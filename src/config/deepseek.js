const OpenAI = require('openai');
require('dotenv').config();

const deepseekClient = new OpenAI({
    baseURL: 'https://api.deepseek.com',
    apiKey: process.env.DEEPSEEK_API_KEY
});

module.exports = deepseekClient; 