const { db } = require('./_firebase');

/**
 * GET /api/jobs
 * Cursor-based Pagination
 */
module.exports = async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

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

        const snapshot = await query.get();
        const jobs = snapshot.docs.map(doc => {
            const data = doc.data();
            // Convert timestamps to ISO strings for JSON serialization
            if (data.createdAt && typeof data.createdAt.toDate === 'function') {
                data.createdAt = data.createdAt.toDate().toISOString();
            }
            if (data.updatedAt && typeof data.updatedAt.toDate === 'function') {
                data.updatedAt = data.updatedAt.toDate().toISOString();
            }
            return { id: doc.id, ...data };
        });

        // Determine next cursor
        const lastVisible = snapshot.docs[snapshot.docs.length - 1];
        const nextCursor = lastVisible ? lastVisible.id : null;

        res.status(200).json({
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
};
