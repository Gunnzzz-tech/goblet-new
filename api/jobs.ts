import type { VercelRequest, VercelResponse } from '@vercel/node';
import fetch from 'node-fetch';
import { pipeline } from 'stream';
import { promisify } from 'util';

const pipelineAsync = promisify(pipeline);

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
    const XML_FEED_URL = 'https://joveo-e30ca98e.s3-accelerate.amazonaws.com/6072781b/80b07119-aab8-48e0-9606-d04b031cb0cb.xml';

    // Fetch the XML feed
    const response = await fetch(XML_FEED_URL);

    if (!response.ok) {
      throw new Error(`Failed to fetch XML: ${response.status} ${response.statusText}`);
    }

    // Forward the content type
    const contentType = response.headers.get('content-type') || 'application/xml';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');

    // Stream the response directly to the client
    await pipelineAsync(response.body, res);

  } catch (error: any) {
    console.error('Error in proxy handler:', error);
    // Only send error JSON if headers haven't been sent yet
    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch job feed',
        message: error?.message || 'Unknown error'
      });
    }
    res.end();
  }
}
