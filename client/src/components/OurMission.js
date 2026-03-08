import React from 'react';
import '../styles/OurMission.css';

function OurMission() {
  return (
    <div className="mission-container">
      <div className="mission-hero">
        <h1>🎯 Our Mission</h1>
        <p className="tagline">Empowering Career Success Through AI</p>
      </div>

      <div className="mission-content">
        <section className="mission-section">
          <h2>Who We Are</h2>
          <p>
            ResumePro AI is a leading AI-powered career platform dedicated to helping professionals
            create compelling resumes and land their dream jobs. Founded in 2023, we've helped over
            100,000 professionals worldwide accelerate their careers.
          </p>
        </section>

        <section className="mission-section">
          <h2>Our Vision</h2>
          <p>
            We envision a world where technology removes barriers to career success. Every person,
            regardless of background or experience level, deserves the tools and guidance to present
            their best professional self.
          </p>
        </section>

        <section className="mission-section">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>🎯 Excellence</h3>
              <p>We strive for the highest quality in everything we do</p>
            </div>
            <div className="value-card">
              <h3>🤝 Integrity</h3>
              <p>We're transparent and honest in our dealings</p>
            </div>
            <div className="value-card">
              <h3>🚀 Innovation</h3>
              <p>We constantly evolve with the latest AI technology</p>
            </div>
            <div className="value-card">
              <h3>💪 Empowerment</h3>
              <p>We empower professionals to succeed</p>
            </div>
          </div>
        </section>

        <section className="mission-section">
          <h2>What We Offer</h2>
          <ul className="mission-list">
            <li>✓ AI-powered resume building and optimization</li>
            <li>✓ ATS compatibility checks to ensure your resume gets seen</li>
            <li>✓ Job-specific resume customization</li>
            <li>✓ Cover letter generation</li>
            <li>✓ Interview preparation with AI feedback</li>
            <li>✓ Career coaching and guidance</li>
            <li>✓ Analytics to track your job search progress</li>
          </ul>
        </section>

        <section className="mission-section">
          <h2>Our Impact</h2>
          <div className="impact-stats">
            <div className="stat">
              <h3>100K+</h3>
              <p>Professionals Helped</p>
            </div>
            <div className="stat">
              <h3>85%</h3>
              <p>Interview Success Rate</p>
            </div>
            <div className="stat">
              <h3>45 Days</h3>
              <p>Average Time to Employment</p>
            </div>
            <div className="stat">
              <h3>50+ Countries</h3>
              <p>Global Reach</p>
            </div>
          </div>
        </section>

        <section className="mission-section">
          <h2>Join Us in Your Career Journey</h2>
          <p>
            Whether you're just starting your career or making a major transition, ResumePro AI is
            here to support you every step of the way. Let's work together to unlock your professional
            potential and achieve your career goals.
          </p>
        </section>
      </div>

      <div className="mission-cta">
        <h3>Ready to transform your career?</h3>
        <button className="btn-start">Start Your Free Trial Today →</button>
      </div>
    </div>
  );
}

export default OurMission;
