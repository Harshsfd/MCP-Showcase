const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// Get all projects
router.get('/', (req, res) => {
  const { level, tag, search } = req.query;
  let sql = 'SELECT * FROM projects';
  let params = [];
  
  if (level || tag || search) {
    sql += ' WHERE';
    const conditions = [];
    
    if (level) {
      conditions.push(' level = ? ');
      params.push(level);
    }
    
    if (tag) {
      conditions.push(' tags LIKE ? ');
      params.push(`%${tag}%`);
    }
    
    if (search) {
      conditions.push(' (title LIKE ? OR description LIKE ? OR tags LIKE ?) ');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    
    sql += conditions.join(' AND ');
  }
  
  sql += ' ORDER BY created_at DESC';
  
  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({
      message: 'Success',
      data: rows
    });
  });
});

// Get single project
router.get('/:id', (req, res) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM projects WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!row) {
      return res.status(404).json({ message: 'Project not found' });
    }
    
    res.json({
      message: 'Success',
      data: row
    });
  });
});

// Create project (admin only)
router.post('/', auth, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'file', maxCount: 1 }]), (req, res) => {
  const { title, description, level, tags, code_snippet } = req.body;
  const image_url = req.files.image ? `/uploads/${req.files.image[0].filename}` : null;
  const file_url = req.files.file ? `/uploads/${req.files.file[0].filename}` : null;
  
  const sql = `INSERT INTO projects (title, description, level, tags, code_snippet, image_url, file_url) 
               VALUES (?, ?, ?, ?, ?, ?, ?)`;
  
  db.run(sql, [title, description, level, tags, code_snippet, image_url, file_url], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    res.json({
      message: 'Project created successfully',
      data: {
        id: this.lastID,
        title,
        description,
        level,
        tags,
        code_snippet,
        image_url,
        file_url
      }
    });
  });
});

// Update project (admin only)
router.put('/:id', auth, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'file', maxCount: 1 }]), (req, res) => {
  const { id } = req.params;
  const { title, description, level, tags, code_snippet } = req.body;
  
  // First get the current project to handle file updates
  db.get('SELECT * FROM projects WHERE id = ?', [id], (err, project) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    
    const image_url = req.files.image ? `/uploads/${req.files.image[0].filename}` : project.image_url;
    const file_url = req.files.file ? `/uploads/${req.files.file[0].filename}` : project.file_url;
    
    const sql = `UPDATE projects 
                 SET title = ?, description = ?, level = ?, tags = ?, code_snippet = ?, image_url = ?, file_url = ?, updated_at = CURRENT_TIMESTAMP 
                 WHERE id = ?`;
    
    db.run(sql, [title, description, level, tags, code_snippet, image_url, file_url, id], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      res.json({
        message: 'Project updated successfully',
        data: {
          id,
          title,
          description,
          level,
          tags,
          code_snippet,
          image_url,
          file_url
        }
      });
    });
  });
});

// Delete project (admin only)
router.delete('/:id', auth, (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM projects WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }
    
    res.json({ message: 'Project deleted successfully' });
  });
});

module.exports = router;