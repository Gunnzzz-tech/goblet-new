import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  // Set CORS headers
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  try {
    // Fetch the XML feed from the S3 bucket
    const xmlResponse = await fetch('https://joveo-c08b42a8.s3-accelerate.amazonaws.com/1afd8eb1.xml');
    
    if (!xmlResponse.ok) {
      throw new Error(`Failed to fetch XML feed: ${xmlResponse.status}`);
    }

    const xmlData = await xmlResponse.text();
    
    // Set content type to XML
    response.setHeader('Content-Type', 'application/xml');
    
    return response.status(200).send(xmlData);
  } catch (error) {
    console.error('Error fetching XML feed:', error);
    return response.status(500).json({ 
      error: 'Failed to fetch job feed',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
