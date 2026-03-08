import React, { useState } from 'react';
import '../styles/Features.css';
import ResumeBuilder from './ResumeBuilder';
import ResumePreview from './ResumePreview';

function Features() {
  const [activeFeature, setActiveFeature] = useState(null);
  const [previewData, setPreviewData] = useState(null);

  const features = [
    {
      icon: '✍️',
      title: 'AI-Powered Resume Builder',
      description: 'Create professional resumes with AI suggestions and smart formatting'
    },
    {
      icon: '🔍',
      title: 'ATS Optimization',
      description: 'Ensure your resume passes Applicant Tracking Systems with optimized keywords'
    },
    {
      icon: '🎯',
      title: 'Job Optimization',
      description: 'Tailor your resume to specific job descriptions automatically'
    },
    {
      icon: '📄',
      title: 'Cover Letter Generator',
      description: 'Generate compelling cover letters in seconds'
    },
    {
      icon: '🎤',
      title: 'Interview Preparation',
      description: 'Practice interviews with AI-powered feedback and suggestions'
    },
    {
      icon: '🤖',
      title: 'ChatGPT Integration',
      description: 'Get AI-powered advice on your resume and career'
    },
    {
      icon: '📊',
      title: 'Real-time Analytics',
      description: 'Track your resume performance and improvement metrics'
    },
    {
      icon: '☁️',
      title: 'Cloud Storage',
      description: 'Save and access your resumes anytime, anywhere'
    }
  ];

  const handleCardClick = (feature) => {
    setActiveFeature(feature);
  };

  const closeModal = () => setActiveFeature(null);

  return (
    <div className="features-container">
      <div className="features-header">
        <h1>✨ Powerful Features</h1>
        <p>Everything you need to land your dream job</p>
      </div>
      
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card" onClick={() => handleCardClick(feature)}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>

      {activeFeature && (
        <div className="form-modal">
          <div className="form-content">
            <h2>{activeFeature.title}</h2>

            {activeFeature.title === 'AI-Powered Resume Builder' && (
              <>
                {previewData ? (
                  <ResumePreview formData={previewData} onBack={() => setPreviewData(null)} />
                ) : (
                  <ResumeBuilder onPreview={(data) => setPreviewData(data)} />
                )}
              </>
            )}

            {activeFeature.title === 'ATS Optimization' && (
              <p>Use our ATS checker to scan your resume for keywords and formatting.</p>
            )}
            {activeFeature.title === 'Job Optimization' && (
              <p>Upload a job description and we'll tailor your resume automatically.</p>
            )}
            {activeFeature.title === 'Cover Letter Generator' && (
              <p>Answer a few questions and we'll draft a compelling cover letter.</p>
            )}
            {activeFeature.title === 'Interview Preparation' && (
              <p>Practice mock interviews and get AI feedback.</p>
            )}
            {activeFeature.title === 'ChatGPT Integration' && (
              <p>Chat with our AI assistant about your career and resume tips.</p>
            )}
            {activeFeature.title === 'Real-time Analytics' && (
              <p>View analytics on your resume views and ATS performance.</p>
            )}
            {activeFeature.title === 'Cloud Storage' && (
              <p>Access and store your resumes securely in the cloud.</p>
            )}

            <button className="close-btn" onClick={closeModal}>X</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Features;
