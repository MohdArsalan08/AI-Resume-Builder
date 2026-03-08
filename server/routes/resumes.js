const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');

// GET all resumes
router.get('/', async (req, res) => {
  try {
    const resumes = await Resume.find();
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new resume
router.post('/', async (req, res) => {
  const { name, email, content } = req.body;
  const newResume = new Resume({ name, email, content });

  try {
    const saved = await newResume.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
