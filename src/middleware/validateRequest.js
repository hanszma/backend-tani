const validateChatRequest = (req, res, next) => {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({
            success: false,
            error: 'Messages array is required and cannot be empty'
        });
    }

    for (const message of messages) {
        if (!message.role || !message.content) {
            return res.status(400).json({
                success: false,
                error: 'Each message must have role and content properties'
            });
        }
    }

    next();
};

module.exports = {
    validateChatRequest
}; 