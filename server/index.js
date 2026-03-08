const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// load environment variables from .env file
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json()); // for parsing application/json

// connect to MongoDB
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-resume-builder';
mongoose.connect(mongoUri);

const connection = mongoose.connection;
connection.once('open', () => {
  console.log('MongoDB database connection established successfully');
});

// serve static files (landing page, signin etc.)
const path = require('path');

// routes
const resumesRouter = require('./routes/resumes');
const gptRouter = require('./routes/gpt');
const authRouter = require('./routes/auth');

app.use('/api/resumes', resumesRouter);
app.use('/api/gpt', gptRouter);
app.use('/api/auth', authRouter);

// static content
app.use(express.static(path.join(__dirname)));

// fallback for SPA or root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
