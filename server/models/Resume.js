const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const resumeSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  content: { type: String, required: true }, // raw text or HTML
  createdAt: { type: Date, default: Date.now },
});

const Resume = mongoose.model('Resume', resumeSchema);

module.exports = Resume;
