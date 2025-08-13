const express = require('express');
const router = express.Router();
const { getAllBlogs } = require('../controllers/blogController');

router.get('/informasi', getAllBlogs);

module.exports = router; 