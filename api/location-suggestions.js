const { createClient } = require('@supabase/supabase-js');

// Load environment variables if not already loaded
try { require('dotenv').config(); } catch (e) { }

const supabaseUrl = process.env.SUPABASE_URL || 'https://tfbjiyknoagcxjzeoqzw.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRmYmppeWtub2FnY3hqemVvcXp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNTM5MzQsImV4cCI6MjA4MDgyOTkzNH0.Mm200p-HjpEgZWLMxI684xmhbCIWcxtcNlVCdkQ3KGk';
const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const { q } = req.query;

    if (!q || q.trim().length < 2) {
        return res.status(200).json({ success: true, data: { suggestions: [] } });
    }

    if (!supabaseKey || supabaseKey === 'placeholder-key') {
        console.warn('Supabase key missing. Location suggestions disabled.');
        return res.status(200).json({ success: true, data: { suggestions: [] } });
    }

    try {
        const { data, error } = await supabase
            .from('jobs')
            .select('location')
            .ilike('location', `%${q}%`)
            .limit(20);

        if (error) throw error;

        // Deduplicate locations and take top 5
        const uniqueLocations = [...new Set(data.map(j => j.location))].slice(0, 5);

        res.status(200).json({ success: true, data: { suggestions: uniqueLocations } });
    } catch (error) {
        console.error('Location Suggestion Error:', error);
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};
