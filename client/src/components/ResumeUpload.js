import React, { useState } from 'react';
import axios from 'axios';

const ResumeUpload = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/resumes', { name, email, content });
      setMessage('Resume saved successfully!');
    } catch (err) {
      setMessage('Error uploading resume');
    }
  };

  return (
    <div>
      <h2>Upload ATS-friendly resume</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Resume Content</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={10} />

        <button type="submit">Submit</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default ResumeUpload;
