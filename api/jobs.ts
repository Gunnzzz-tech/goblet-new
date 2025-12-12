import type { VercelRequest, VercelResponse } from '@vercel/node';
import fetch from 'node-fetch';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    console.log('Fetching XML feed from S3...');
    
    const XML_FEED_URL = 'https://joveo-e30ca98e.s3-accelerate.amazonaws.com/6072781b/80b07119-aab8-48e0-9606-d04b031cb0cb.xml';
    
    // Fetch the XML feed
    const response = await fetch(XML_FEED_URL);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch XML: ${response.status} ${response.statusText}`);
    }
    
    const xmlText = await response.text();
    console.log('XML fetched, length:', xmlText.length);
    
    // Parse XML using basic string parsing (no external libraries needed)
    const jobs: any[] = [];
    
    // Extract all job elements
    const jobMatches = xmlText.match(/<job>[\s\S]*?<\/job>/g) || [];
    console.log('Found jobs:', jobMatches.length);
    
    jobMatches.forEach((jobXml: string, index: number) => {
      try {
        const getTagValue = (tag: string, xml: string): string => {
          const regex = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>|<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
          const match = xml.match(regex);
          return match ? (match[1] || match[2] || '').trim() : '';
        };
        
        const id = getTagValue('referencenumber', jobXml) || getTagValue('id', jobXml) || `job-${index}`;
        const title = getTagValue('title', jobXml);
        const company = getTagValue('company', jobXml);
        const city = getTagValue('city', jobXml);
        const state = getTagValue('state', jobXml);
        const country = getTagValue('country', jobXml);
        const description = getTagValue('description', jobXml);
        const jobType = getTagValue('jobtype', jobXml);
        const category = getTagValue('category', jobXml);
        const salary = getTagValue('salary', jobXml);
        const experience = getTagValue('experience', jobXml);
        const url = getTagValue('url', jobXml);
        const date = getTagValue('date', jobXml);
        
        // Build location string
        const locationParts = [city, state, country].filter(Boolean);
        const location = locationParts.join(', ') || 'Remote';
        
        // Parse salary
        let salaryMin, salaryMax;
        if (salary) {
          const salaryMatch = salary.match(/(\d+(?:,\d+)?(?:\.\d+)?)\s*-?\s*(\d+(?:,\d+)?(?:\.\d+)?)?/);
          if (salaryMatch) {
            salaryMin = parseFloat(salaryMatch[1].replace(/,/g, ''));
            salaryMax = salaryMatch[2] ? parseFloat(salaryMatch[2].replace(/,/g, '')) : salaryMin;
          }
        }
        
        const job = {
          id,
          title: title || 'No Title',
          company: {
            name: company || 'Unknown Company',
            logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(company || 'Unknown')}&background=random`
          },
          location,
          description: description || '',
          salary: salary ? {
            min: salaryMin || 0,
            max: salaryMax || 0,
            currency: 'USD'
          } : undefined,
          experienceLevel: experience || 'Not specified',
          employmentType: jobType ? [jobType] : [],
          workSchedule: jobType ? [jobType] : [],
          category: category || 'General',
          postedDate: date || new Date().toISOString(),
          externalUrl: url || '',
          requirements: [],
          benefits: []
        };
        
        jobs.push(job);
      } catch (error) {
        console.error('Error parsing job:', error);
      }
    });
    
    console.log('Parsed jobs:', jobs.length);
    
    // Return as JSON
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    
    return res.status(200).json({
      success: true,
      data: {
        jobs,
        pagination: {
          total: jobs.length,
          page: 1,
          limit: jobs.length
        }
      }
    });
  } catch (error: any) {
    console.error('Error in handler:', error);
    return res.status(500).json({ 
      success: false,
      error: 'Failed to fetch job feed',
      message: error?.message || 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
}
