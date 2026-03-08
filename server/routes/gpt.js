const express = require('express');
const router = express.Router();
const OpenAI = require('openai');

// ensure OPENAI_API_KEY is set in .env
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post('/generate', async (req, res) => {
  const { prompt } = req.body; // expected user instructions for GPT

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1024,
    });

    const output = completion.choices[0].message.content;
    res.json({ output });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
