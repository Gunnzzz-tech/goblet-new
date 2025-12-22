const { supabase } = require('../api/_lib/supabase');
const fs = require('fs');
const path = require('path');

/**
 * Script to select 20 diverse featured jobs and save their IDs
 * The API will use this list to show featured jobs on the first page
 */

async function selectFeaturedJobs() {
    console.log('\n' + '='.repeat(70));
    console.log('SELECTING 20 FEATURED JOBS FROM ALL COMPANIES');
    console.log('='.repeat(70) + '\n');

    console.log('Step 1: Fetching jobs from all companies...\n');

    // Fetch a good sample of jobs from the database
    const { data: allJobs, error: fetchError } = await supabase
        .from('jobs')
        .select('*')
        .limit(2000);

    if (fetchError) {
        console.error('❌ Error fetching jobs:', fetchError);
        return;
    }

    console.log(`Total jobs fetched: ${allJobs.length}`);

    // Group jobs by company
    const jobsByCompany = {};
    allJobs.forEach(job => {
        if (!jobsByCompany[job.company]) {
            jobsByCompany[job.company] = [];
        }
        jobsByCompany[job.company].push(job);
    });

    const companies = Object.keys(jobsByCompany).sort();
    console.log(`\nUnique companies found: ${companies.length}`);
    companies.forEach(c => {
        console.log(`  - ${c}: ${jobsByCompany[c].length} jobs`);
    });

    // Select diverse jobs - distribute evenly across companies
    const featuredJobs = [];
    const jobsPerCompany = Math.floor(20 / companies.length); // Base allocation
    const remainder = 20 % companies.length; // Extra jobs to distribute

    console.log(`\nStep 2: Selecting jobs (${jobsPerCompany} per company + ${remainder} extra)...\n`);

    companies.forEach((company, idx) => {
        const companyJobs = jobsByCompany[company];
        const allocation = jobsPerCompany + (idx < remainder ? 1 : 0);

        // Get diverse jobs from this company (spread across different industries/titles)
        const selectedJobs = [];
        const seenIndustries = new Set();
        const seenTitles = new Set();

        for (const job of companyJobs) {
            if (selectedJobs.length >= allocation) break;

            const titleKey = job.title.substring(0, 30); // First 30 chars to avoid exact duplicates

            // Prefer jobs from different industries and different title patterns
            if (!seenIndustries.has(job.industry) || !seenTitles.has(titleKey)) {
                selectedJobs.push(job);
                seenIndustries.add(job.industry);
                seenTitles.add(titleKey);
            } else if (selectedJobs.length < allocation) {
                // Fill remaining slots even if duplicate industry
                selectedJobs.push(job);
            }
        }

        featuredJobs.push(...selectedJobs);
        console.log(`✓ ${company}: Selected ${selectedJobs.length} jobs`);
        selectedJobs.forEach((job, i) => {
            console.log(`    ${i + 1}. ${job.title} (${job.industry})`);
        });
        console.log('');
    });

    console.log(`\nTotal featured jobs selected: ${featuredJobs.length}\n`);
    console.log('='.repeat(70));
    console.log('FINAL 20 FEATURED JOBS:');
    console.log('='.repeat(70));
    featuredJobs.forEach((job, idx) => {
        console.log(`${idx + 1}. ${job.company} - ${job.title}`);
        console.log(`   Industry: ${job.industry} | Location: ${job.location}`);
    });
    console.log('='.repeat(70));

    // Save job IDs to a JSON file
    console.log('\nStep 3: Saving featured job IDs to file...\n');

    const featuredJobIds = featuredJobs.map(j => j.id);
    const outputPath = path.join(__dirname, '../api/featured-jobs.json');

    const output = {
        lastUpdated: new Date().toISOString(),
        count: featuredJobIds.length,
        jobIds: featuredJobIds,
        jobs: featuredJobs.map(j => ({
            id: j.id,
            title: j.title,
            company: j.company,
            industry: j.industry,
            location: j.location
        }))
    };

    fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));

    console.log(`✅ Saved ${featuredJobIds.length} featured job IDs to: ${outputPath}\n`);

    // Show company distribution
    const companyCount = {};
    featuredJobs.forEach(j => {
        companyCount[j.company] = (companyCount[j.company] || 0) + 1;
    });

    console.log('Company distribution in featured jobs:');
    Object.entries(companyCount).forEach(([company, count]) => {
        console.log(`  ${company}: ${count} jobs`);
    });

    console.log('\n' + '='.repeat(70));
    console.log('✅ DONE! Featured jobs list is ready.');
    console.log('Next step: Update the API to use this list for the first page');
    console.log('='.repeat(70) + '\n');
}

selectFeaturedJobs().catch(error => {
    console.error('❌ Error:', error);
});
