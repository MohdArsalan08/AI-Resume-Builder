import React, { useState } from 'react';
import axios from 'axios';

const ChatGPT = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');

  const handleSend = async () => {
    try {
      const res = await axios.post('/api/gpt/generate', { prompt });
      setResponse(res.data.output);
    } catch (err) {
      setResponse('Error contacting GPT');
    }
  };

  return (
    <div>
      <h2>Chat with AI</h2>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={5}
      ></textarea>
      <button onClick={handleSend}>Send</button>
      <div>
        <h3>Response</h3>
        <p>{response}</p>
      </div>
    </div>
  );
};

export default ChatGPT;
