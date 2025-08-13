const express = require('express');
const router = express.Router();
const { chatCompletion } = require('../controllers/chatController');

router.post('/chat', chatCompletion);

module.exports = router; 