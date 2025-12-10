export default async function handler(req: any, res: any) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Dynamically import node-fetch for compatibility
    const fetch = (await import('node-fetch')).default;
    
    // Fetch the XML feed from the S3 bucket
    const xmlResponse = await fetch('https://joveo-c08b42a8.s3-accelerate.amazonaws.com/1afd8eb1.xml');
    
    if (!xmlResponse.ok) {
      throw new Error(`Failed to fetch XML feed: ${xmlResponse.status}`);
    }

    const xmlData = await xmlResponse.text();
    
    // Set content type to XML
    res.setHeader('Content-Type', 'application/xml');
    
    return res.status(200).send(xmlData);
  } catch (error: any) {
    console.error('Error fetching XML feed:', error);
    return res.status(500).json({ 
      error: 'Failed to fetch job feed',
      message: error?.message || 'Unknown error'
    });
  }
}
