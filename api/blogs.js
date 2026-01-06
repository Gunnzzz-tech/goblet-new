module.exports = async (req, res) => {
    res.json({
        success: true,
        data: [],
        pagination: {
            total: 0,
            page: 1,
            totalPages: 1
        }
    });
};
