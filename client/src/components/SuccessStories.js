import React from 'react';
import '../styles/SuccessStories.css';

function SuccessStories() {
  const stories = [
    {
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      company: 'Google',
      quote: 'ResumePro AI helped me optimize my resume and I got hired at Google within 3 months!',
      image: '👩‍💼'
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager',
      company: 'Meta',
      quote: 'The job optimizer feature was a game-changer. My resume now matches job descriptions perfectly.',
      image: '👨‍💼'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Data Scientist',
      company: 'Amazon',
      quote: 'The ATS optimization feature ensured my resume passed all systems. Highly recommended!',
      image: '👩‍🔬'
    },
    {
      name: 'David Park',
      role: 'UX Designer',
      company: 'Apple',
      quote: 'Interview prep helped me prepare thoroughly. Got the job offer within weeks!',
      image: '👨‍🎨'
    },
    {
      name: 'Lisa Anderson',
      role: 'DevOps Engineer',
      company: 'Microsoft',
      quote: 'The cover letter generator saved me hours and impressed my hiring manager.',
      image: '👩‍💻'
    },
    {
      name: 'James Wilson',
      role: 'Business Analyst',
      company: 'Accenture',
      quote: 'Best investment for my career. Multiple job offers within a month!',
      image: '👨‍💼'
    }
  ];

  return (
    <div className="success-stories-container">
      <div className="stories-header">
        <h1>🌟 Success Stories</h1>
        <p>Join thousands of professionals who landed their dream jobs</p>
      </div>
      
      <div className="stories-grid">
        {stories.map((story, index) => (
          <div key={index} className="story-card">
            <div className="story-avatar">{story.image}</div>
            <h3>{story.name}</h3>
            <p className="role">{story.role} @ {story.company}</p>
            <p className="quote">"{story.quote}"</p>
            <div className="story-rating">⭐⭐⭐⭐⭐</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SuccessStories;
