import React, { useState } from 'react';
import '../styles/Demo.css';

function Demo() {
  const [activeDemo, setActiveDemo] = useState(0);

  const demos = [
    {
      title: 'Resume Builder Demo',
      description: 'Watch how easy it is to build a professional resume in minutes',
      videoId: 'dQw4w9WgXcQ', // Replace with actual video ID
      steps: ['Create sections', 'Add content', 'Get AI suggestions', 'Download']
    },
    {
      title: 'Job Optimizer Demo',
      description: 'See how the optimizer tailors your resume to job descriptions',
      videoId: 'dQw4w9WgXcQ',
      steps: ['Paste job description', 'Upload resume', 'Get suggestions', 'Download optimized']
    },
    {
      title: 'Interview Prep Demo',
      description: 'Practice interviews with AI and get instant feedback',
      videoId: 'dQw4w9WgXcQ',
      steps: ['Select role', 'Practice questions', 'Get feedback', 'Improve']
    },
    {
      title: 'Cover Letter Demo',
      description: 'Generate compelling cover letters in seconds',
      videoId: 'dQw4w9WgXcQ',
      steps: ['Enter job details', 'AI generates', 'Customize', 'Download']
    }
  ];

  return (
    <div className="demo-container">
      <div className="demo-header">
        <h1>🎬 Live Demo</h1>
        <p>See ResumePro AI in action</p>
      </div>

      <div className="demo-tabs">
        {demos.map((demo, index) => (
          <button
            key={index}
            className={`demo-tab ${activeDemo === index ? 'active' : ''}`}
            onClick={() => setActiveDemo(index)}
          >
            {demo.title}
          </button>
        ))}
      </div>

      <div className="demo-content">
        <div className="demo-video">
          <div className="video-placeholder">
            <div className="play-button">▶️</div>
            <p>Video Demo: {demos[activeDemo].title}</p>
          </div>
        </div>

        <div className="demo-info">
          <h3>{demos[activeDemo].title}</h3>
          <p>{demos[activeDemo].description}</p>
          
          <div className="demo-steps">
            <h4>Steps:</h4>
            <ol>
              {demos[activeDemo].steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          <button className="btn-try-now">Try Now →</button>
        </div>
      </div>
    </div>
  );
}

export default Demo;
