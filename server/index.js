const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '../.env') });
const { db } = require('./firebase');
const { ingestJobs } = require('./ingest');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Root Route
app.get('/', (req, res) => {
    res.send('Joblet Backend is Running! 🚀 <br> API endpoints: /api/jobs, /api/health');
});

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// Trigger Ingestion Manually
app.post('/api/jobs/sync', async (req, res) => {
    try {
        ingestJobs(); // Run in background
        res.json({ message: 'Ingestion started in background' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * GET /api/jobs
 * Cursor-based Pagination
 * Query Params: 
 *  - limit: number (default 20)
 *  - cursor: string (ID of the last job seen)
 *  - sort: 'newest' | 'oldest' (default newest)
 */
app.get('/api/jobs', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const cursorId = req.query.cursor;
        const sortOrder = req.query.sort === 'oldest' ? 'asc' : 'desc';

        // Base Query
        let query = db.collection('jobs')
            .orderBy('createdAt', sortOrder)
            .limit(limit);

        // Apply Cursor if provided
        if (cursorId) {
            const cursorDoc = await db.collection('jobs').doc(cursorId).get();
            if (cursorDoc.exists) {
                query = query.startAfter(cursorDoc);
            }
        }

        // Apply Filters (Basic implementation)
        // Note: Firestore requires composite indexes for complex filtering + sorting
        if (req.query.category) {
            // This might require an index if combined with orderBy('createdAt')
            // For now, we'll keep it simple. If complex filtering is needed, 
            // we might need to do some in-memory filtering or specific indexes.
        }

        const snapshot = await query.get();
        const jobs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        // Determine next cursor
        const lastVisible = snapshot.docs[snapshot.docs.length - 1];
        const nextCursor = lastVisible ? lastVisible.id : null;

        res.json({
            success: true,
            data: {
                jobs,
                pagination: {
                    nextCursor,
                    hasMore: jobs.length === limit
                }
            }
        });

    } catch (error) {
        console.error('API Error:', error);
        res.status(500).json({
            success: false,
            error: { message: 'Internal Server Error', details: error.message }
        });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
