const fetch = require('node-fetch');
const xml2js = require('xml2js');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '../.env') });
const { db, admin } = require('./firebase');

const XML_URL = 'https://joveo-e30ca98e.s3-accelerate.amazonaws.com/6072781b/80b07119-aab8-48e0-9606-d04b031cb0cb.xml';

async function ingestJobs() {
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

        // Adjust this path based on the actual XML structure. 
        // Usually it's result.source.job or result.jobs.job
        const jobs = Array.isArray(result.source?.job) ? result.source.job :
            (Array.isArray(result.jobs?.job) ? result.jobs.job : []);

        console.log(`Found ${jobs.length} jobs to process.`);

        if (jobs.length === 0) {
            console.log('No jobs found in parsed XML structure. Check structure:', Object.keys(result));
            return;
        }

        // 3. Batch Write to Firestore
        const batchSize = 400; // Limit is 500
        let batch = db.batch();
        let opsCount = 0;
        let totalProcessed = 0;

        for (const [index, rawJob] of jobs.entries()) {

            // Map XML fields to our Schema
            const id = rawJob.referencenumber || rawJob.id || `job-${index}`;
            const now = new Date();

            // Helper parsing logic (simplified version of frontend logic)
            const title = rawJob.title || 'No Title';
            const location = [rawJob.city, rawJob.state, rawJob.country].filter(Boolean).join(', ') || 'Remote';

            // Parse Salary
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
                updatedAt: admin.firestore.FieldValue.serverTimestamp(),
                applyUrl: rawJob.url || '',
                rawSource: 'xml_feed',
                searchKeywords: [title, rawJob.company, location, rawJob.category].filter(Boolean).map(s => s.toLowerCase())
            };

            const docRef = db.collection('jobs').doc(id);
            batch.set(docRef, jobData, { merge: true });

            opsCount++;
            totalProcessed++;

            if (opsCount >= batchSize) {
                console.log(`Committing batch of ${opsCount} jobs... (Total: ${totalProcessed})`);
                await batch.commit();
                batch = db.batch(); // New batch
                opsCount = 0;
            }
        }

        if (opsCount > 0) {
            console.log(`Committing final batch of ${opsCount} jobs...`);
            await batch.commit();
        }

        console.log('✅ Ingestion Complete!');

    } catch (error) {
        console.error('❌ Ingestion Failed:', error);
    }
}

// Allow running directly
if (require.main === module) {
    ingestJobs();
}

module.exports = { ingestJobs };
