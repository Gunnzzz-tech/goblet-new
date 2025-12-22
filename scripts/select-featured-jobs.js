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

    // Fetch MORE jobs to ensure we get all 7 companies
    const { data: allJobs, error: fetchError } = await supabase
        .from('jobs')
        .select('*')
        .limit(5000);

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

    // Ensure we have all 7 expected companies
    const expectedCompanies = [
        'Christus Health',
        'GBS UK',
        'Kornferry Honeywell',
        'Maxion Research',
        'MetroHealth',
        'Outlier AI',
        'Yale New Haven Health'
    ];

    const missingCompanies = expectedCompanies.filter(c => !companies.includes(c));
    if (missingCompanies.length > 0) {
        console.warn(`\n⚠️  Warning: Missing companies: ${missingCompanies.join(', ')}`);
        console.warn('Continuing with available companies...\n');
    }

    // Select diverse jobs - MINIMUM 2 per company, then distribute remaining slots
    const featuredJobs = [];
    const MIN_JOBS_PER_COMPANY = 2;
    const TOTAL_FEATURED_JOBS = 20;

    // First pass: Get minimum 2 jobs from each company
    console.log(`\nStep 2: Selecting minimum ${MIN_JOBS_PER_COMPANY} jobs from each company...\n`);

    const selectedByCompany = {};

    companies.forEach(company => {
        const companyJobs = jobsByCompany[company];
        const selectedJobs = [];
        const seenIndustries = new Set();
        const seenTitles = new Set();

        // Select diverse jobs from this company
        for (const job of companyJobs) {
            if (selectedJobs.length >= MIN_JOBS_PER_COMPANY) break;

            const titleKey = job.title.substring(0, 30);

            // Prefer jobs from different industries and titles
            if (!seenIndustries.has(job.industry) || !seenTitles.has(titleKey)) {
                selectedJobs.push(job);
                seenIndustries.add(job.industry);
                seenTitles.add(titleKey);
            } else if (selectedJobs.length < MIN_JOBS_PER_COMPANY) {
                selectedJobs.push(job);
            }
        }

        selectedByCompany[company] = selectedJobs;
        featuredJobs.push(...selectedJobs);

        console.log(`✓ ${company}: Selected ${selectedJobs.length} jobs`);
        selectedJobs.forEach((job, i) => {
            console.log(`    ${i + 1}. ${job.title} (${job.industry})`);
        });
        console.log('');
    });

    // Second pass: Distribute remaining slots proportionally
    const remainingSlots = TOTAL_FEATURED_JOBS - featuredJobs.length;

    if (remainingSlots > 0) {
        console.log(`\nStep 3: Distributing ${remainingSlots} remaining slots...\n`);

        // Sort companies by number of available jobs (descending)
        const companiesBySize = companies.sort((a, b) =>
            jobsByCompany[b].length - jobsByCompany[a].length
        );

        let slotsDistributed = 0;

        for (const company of companiesBySize) {
            if (slotsDistributed >= remainingSlots) break;

            const companyJobs = jobsByCompany[company];
            const alreadySelected = selectedByCompany[company];
            const alreadySelectedIds = new Set(alreadySelected.map(j => j.id));

            // Get one more job from this company
            const availableJobs = companyJobs.filter(j => !alreadySelectedIds.has(j.id));

            if (availableJobs.length > 0) {
                const nextJob = availableJobs[0];
                selectedByCompany[company].push(nextJob);
                featuredJobs.push(nextJob);
                slotsDistributed++;

                console.log(`✓ ${company}: Added 1 more job (${nextJob.title})`);
            }
        }
        console.log('');
    }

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
