const express = require('express');
const router = express.Router();
const { getBlogs, getBlogBySlug, getAllBlogsAdmin, createBlog, updateBlog, deleteBlog, seedBlogs } = require('../controllers/blog.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.get('/', getBlogs);
router.get('/admin/all', protect, adminOnly, getAllBlogsAdmin);
router.get('/:slug', getBlogBySlug);
router.post('/seed', seedBlogs);
router.post('/', protect, adminOnly, createBlog);
router.put('/:id', protect, adminOnly, updateBlog);
router.delete('/:id', protect, adminOnly, deleteBlog);

module.exports = router;
