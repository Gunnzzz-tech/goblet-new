const fetch = require('node-fetch');
const xml2js = require('xml2js');
const { db, admin } = require('./_firebase');

const XML_URL = 'https://joveo-e30ca98e.s3-accelerate.amazonaws.com/6072781b/80b07119-aab8-48e0-9606-d04b031cb0cb.xml';

/**
 * GET /api/ingest
 * Triggers XML feed ingestion.
 * Note on Vercel: Serverless functions have timeout limits (10s on Hobby, 60s on Pro).
 * Large feeds might timeout. Consider parsing only a subset or using a proper background worker if strictly on Vercel.
 */
module.exports = async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Optional: Add a secret key check to prevent unauthorized triggering
    /*
    if (req.query.secret !== process.env.INGEST_SECRET) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    */

    console.log('🚀 Starting Job Ingestion...');

    try {
        // 1. Fetch XML
        console.log('Fetching XML feed...');
        const response = await fetch(XML_URL);
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const text = await response.text();

        // 2. Parse XML
        console.log('Parsing XML...');
        const parser = new xml2js.Parser({ explicitArray: false });
        const result = await parser.parseStringPromise(text);

        const jobs = Array.isArray(result.source?.job) ? result.source.job :
            (Array.isArray(result.jobs?.job) ? result.jobs.job : []);

        console.log(`Found ${jobs.length} jobs to process.`);

        if (jobs.length === 0) {
            return res.status(200).json({ message: 'No jobs found in XML.' });
        }

        // 3. Batch Write to Firestore
        // Vercel Limit Optimization: Process only first N jobs if needed to avoid timeout, or process chunks.
        // For now, we process as many as possible.
        const batchSize = 400;
        let batch = db.batch();
        let opsCount = 0;
        let totalProcessed = 0;
        // Safety Break for Serverless Timeout prevention (e.g. process max 500 jobs per invocation)
        // Adjust MAX_JOBS_PER_RUN based on your Vercel plan timeouts.
        const MAX_JOBS_PER_RUN = 1000;

        for (const [index, rawJob] of jobs.entries()) {
            if (totalProcessed >= MAX_JOBS_PER_RUN) break;

            const id = rawJob.referencenumber || rawJob.id || `job-${index}`;
            const now = new Date();

            const title = rawJob.title || 'No Title';
            const location = [rawJob.city, rawJob.state, rawJob.country].filter(Boolean).join(', ') || 'Remote';

            let salaryMin = 0, salaryMax = 0;
            if (rawJob.salary) {
                const match = rawJob.salary.toString().match(/(\d+)/g);
                if (match) {
                    salaryMin = parseFloat(match[0]) || 0;
                    salaryMax = parseFloat(match[1]) || salaryMin;
                }
            }

            const jobData = {
                id: id,
                title: title,
                description: rawJob.description || '',
                role: title,
                category: rawJob.category || 'General',
                location: location,
                isRemote: rawJob.jobtype?.toLowerCase().includes('remote') || location.toLowerCase().includes('remote'),
                company: {
                    name: rawJob.company || 'Unknown',
                    industry: rawJob.category || 'General'
                },
                salaryMin,
                salaryMax,
                salaryType: 'yearly',
                createdAt: rawJob.date ? new Date(rawJob.date) : now,
                // Use JS dates instead of serverTimestamp for consistency in this script
                updatedAt: now,
                applyUrl: rawJob.url || '',
                rawSource: 'xml_feed',
                searchKeywords: [title, rawJob.company, location, rawJob.category].filter(Boolean).map(s => s.toLowerCase())
            };

            const docRef = db.collection('jobs').doc(id);
            batch.set(docRef, jobData, { merge: true });

            opsCount++;
            totalProcessed++;

            if (opsCount >= batchSize) {
                await batch.commit();
                batch = db.batch();
                opsCount = 0;
            }
        }

        if (opsCount > 0) {
            await batch.commit();
        }

        console.log('✅ Ingestion Complete!');
        res.status(200).json({
            success: true,
            message: `Ingested ${totalProcessed} jobs.`,
            totalFound: jobs.length
        });

    } catch (error) {
        console.error('❌ Ingestion Failed:', error);
        res.status(500).json({ error: error.message });
    }
};
