const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Configure multer for blog images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'blog-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Get all blog posts
router.get('/', (req, res) => {
  db.all('SELECT * FROM blog_posts ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({
      message: 'Success',
      data: rows
    });
  });
});

// Get single blog post
router.get('/:id', (req, res) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM blog_posts WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!row) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    
    res.json({
      message: 'Success',
      data: row
    });
  });
});

// Create blog post (admin only)
router.post('/', auth, upload.single('image'), (req, res) => {
  const { title, content, author } = req.body;
  const image_url = req.file ? `/uploads/${req.file.filename}` : null;
  
  const sql = `INSERT INTO blog_posts (title, content, author, image_url) 
               VALUES (?, ?, ?, ?)`;
  
  db.run(sql, [title, content, author, image_url], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    res.json({
      message: 'Blog post created successfully',
      data: {
        id: this.lastID,
        title,
        content,
        author,
        image_url
      }
    });
  });
});

// Update blog post (admin only)
router.put('/:id', auth, upload.single('image'), (req, res) => {
  const { id } = req.params;
  const { title, content, author } = req.body;
  
  // First get the current post to handle image update
  db.get('SELECT * FROM blog_posts WHERE id = ?', [id], (err, post) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!post) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    
    const image_url = req.file ? `/uploads/${req.file.filename}` : post.image_url;
    
    const sql = `UPDATE blog_posts 
                 SET title = ?, content = ?, author = ?, image_url = ?, updated_at = CURRENT_TIMESTAMP 
                 WHERE id = ?`;
    
    db.run(sql, [title, content, author, image_url, id], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      res.json({
        message: 'Blog post updated successfully',
        data: {
          id,
          title,
          content,
          author,
          image_url
        }
      });
    });
  });
});

// Delete blog post (admin only)
router.delete('/:id', auth, (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM blog_posts WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    
    res.json({ message: 'Blog post deleted successfully' });
  });
});

module.exports = router;