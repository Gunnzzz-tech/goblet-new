const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

// Enable CORS for local development
app.use(cors());
app.use(express.json());

// Import API routes
const jobsHandler = require('./api/jobs');
const countHandler = require('./api/jobs/count');

// API Routes
app.get('/api/jobs', async (req, res) => {
    await jobsHandler(req, res);
});

app.get('/api/jobs/count', async (req, res) => {
    await countHandler(req, res);
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Local API server is running' });
});

app.listen(PORT, () => {
    console.log(`\n${'='.repeat(70)}`);
    console.log(`🚀 Local API Server running on http://localhost:${PORT}`);
    console.log(`${'='.repeat(70)}`);
    console.log(`\nAvailable endpoints:`);
    console.log(`  - GET /api/jobs`);
    console.log(`  - GET /api/jobs/count`);
    console.log(`  - GET /api/health`);
    console.log(`\n${'='.repeat(70)}\n`);
});
