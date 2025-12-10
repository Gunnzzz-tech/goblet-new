const https = require('https');

module.exports = async (req: any, res: any) => {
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
    
    // Fetch the XML feed from the S3 bucket
    const xmlData = await new Promise((resolve, reject) => {
      const url = 'https://joveo-c08b42a8.s3-accelerate.amazonaws.com/1afd8eb1.xml';
      
      https.get(url, (response: any) => {
        console.log('Response status:', response.statusCode);
        
        if (response.statusCode !== 200) {
          reject(new Error(`HTTP ${response.statusCode}`));
          return;
        }

        let data = '';
        response.setEncoding('utf8');
        response.on('data', (chunk: string) => {
          data += chunk;
        });
        response.on('end', () => {
          console.log('Data received, length:', data.length);
          resolve(data);
        });
      }).on('error', (error: Error) => {
        console.error('HTTPS error:', error);
        reject(error);
      });
    });
    
    // Set content type to XML
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    
    console.log('Sending XML response');
    return res.status(200).send(xmlData);
  } catch (error: any) {
    console.error('Error in handler:', error);
    return res.status(500).json({ 
      error: 'Failed to fetch job feed',
      message: error?.message || 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
};
