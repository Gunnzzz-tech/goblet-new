const { createClient } = require('@supabase/supabase-js');

// Load environment variables if not already loaded
try { require('dotenv').config(); } catch (e) { }

// Support for a separate Blog Database if needed, otherwise fallback to main
const supabaseUrl = process.env.BLOG_SUPABASE_URL || process.env.SUPABASE_URL || 'https://tfbjiyknoagcxjzeoqzw.supabase.co';
const supabaseKey = process.env.BLOG_SUPABASE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey || 'placeholder-key');

module.exports = async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const { q } = req.query;

    if (!q || q.trim().length < 2) {
        return res.status(200).json({ success: true, data: { suggestions: [] } });
    }

    try {
        const { data, error } = await supabase
            .from('blog_posts')
            .select('title')
            .ilike('title', `%${q}%`)
            .limit(10);

        if (error) throw error;

        const uniqueTitles = [...new Set(data.map(p => p.title))].slice(0, 5);
        res.status(200).json({ success: true, data: { suggestions: uniqueTitles } });
    } catch (error) {
        console.error('Blog Suggestion Error:', error);
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};
