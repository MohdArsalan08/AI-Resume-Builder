import React, { useState } from 'react';
import '../styles/Welcome.css';
import Features from './Features';

function Welcome({ onLoginClick, onSignUpClick }) {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "How does AI help create better resumes?",
      answer: "Our AI analyzes thousands of successful resumes and job descriptions to suggest the most relevant content, keywords, and formatting for your target role."
    },
    {
      question: "Are the resumes ATS-friendly?",
      answer: "Yes! All our templates are designed to pass Applicant Tracking Systems. We use industry-standard formatting and include relevant keywords."
    },
    {
      question: "Can I download my resume as PDF?",
      answer: "Absolutely! Your resume is instantly available for download as a professional PDF that looks great on any device."
    },
    {
      question: "Is my data secure?",
      answer: "We take privacy seriously. Your data is encrypted and never shared with third parties. You can delete your account anytime."
    }
  ];

  const successStories = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      company: "Google",
      quote: "ResumePro AI helped me land my dream job at Google. The AI suggestions were spot-on!",
      image: "👩‍💻"
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      company: "Microsoft",
      quote: "Within 2 weeks of using ResumePro AI, I got 3 interview calls. Amazing results!",
      image: "👨‍💼"
    },
    {
      name: "Emily Rodriguez",
      role: "UX Designer",
      company: "Adobe",
      quote: "The templates are beautiful and the AI content suggestions saved me hours of work.",
      image: "👩‍🎨"
    }
  ];

  return (
    <div className="welcome-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome Back to <span className="brand-name">
                AI Resume Builder
              </span>
            </h1>
            <p className="hero-subtitle">
              Your AI-powered resume builder is ready to create professional, ATS-friendly resumes in minutes.
              Sign in to continue building amazing resumes or create a new account to get started.
            </p>

            {/* line-by-line partner/tooltip list */}
            <div className="hero-partners">
              <p>Welcome back me 🔵 Google</p>
              <p>⚫ GitHub</p>
              <p>🔷 LinkedIn</p>
            </div>

            <div className="hero-buttons">
              <button className="btn-primary" onClick={onLoginClick}>
                <span className="btn-icon">🔓</span>
                Login to Your Account
              </button>
              <button className="btn-secondary" onClick={onSignUpClick}>
                <span className="btn-icon">✨</span>
                Create New Account
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="floating-cards">
              <div className="card card-1">
                <div className="card-icon">📄</div>
                <div className="card-title">Professional Templates</div>
                <div className="card-desc">ATS-optimized designs</div>
              </div>
              <div className="card card-2">
                <div className="card-icon">🤖</div>
                <div className="card-title">AI-Powered</div>
                <div className="card-desc">Smart content suggestions</div>
              </div>
              <div className="card card-3">
                <div className="card-icon">⚡</div>
                <div className="card-title">Instant Download</div>
                <div className="card-desc">PDF ready in seconds</div>
              </div>
            </div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="background-elements">
          <div className="bg-circle bg-circle-1"></div>
          <div className="bg-circle bg-circle-2"></div>
          <div className="bg-circle bg-circle-3"></div>
        </div>
      </div>

      {/* Features Section */}
      {/* use centralized Features component for all items */}
      <section className="features-section">
        <Features />
      </section>

      {/* Success Stories Section */}
      <section className="success-stories-section">
        <div className="container">
          <div className="section-header">
            <h2>⭐ Success Stories</h2>
            <p>Real people, real results</p>
          </div>
          <div className="stories-grid">
            {successStories.map((story, index) => (
              <div key={index} className="story-card">
                <div className="story-avatar">{story.image}</div>
                <div className="story-content">
                  <blockquote>"{story.quote}"</blockquote>
                  <div className="story-author">
                    <h4>{story.name}</h4>
                    <p>{story.role} at {story.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="demo-section">
        <div className="container">
          <div className="demo-content">
            <div className="demo-text">
              <h2>🎬 See It In Action</h2>
              <p>Watch how easy it is to create a professional resume with AI assistance</p>
              <div className="demo-features">
                <div className="demo-feature">
                  <span className="demo-icon">⚡</span>
                  <span>5-minute setup</span>
                </div>
                <div className="demo-feature">
                  <span className="demo-icon">🎯</span>
                  <span>ATS-optimized</span>
                </div>
                <div className="demo-feature">
                  <span className="demo-icon">🤖</span>
                  <span>AI-powered content</span>
                </div>
              </div>
              <button className="btn-demo" onClick={onSignUpClick}>
                Try It Free
              </button>
            </div>
            <div className="demo-visual">
              <div className="demo-screenshot">
                <div className="screenshot-placeholder">
                  <div className="resume-preview">
                    <div className="resume-header">
                      <div className="avatar">👤</div>
                      <div className="contact-info">
                        <h3>John Doe</h3>
                        <p>Software Engineer</p>
                        <p>📧 john@example.com | 📱 (555) 123-4567</p>
                      </div>
                    </div>
                    <div className="resume-section">
                      <h4>Experience</h4>
                      <div className="job-item">
                        <h5>Senior Developer</h5>
                        <p>Tech Corp • 2020-Present</p>
                        <ul>
                          <li>Led development of scalable web applications</li>
                          <li>Improved system performance by 40%</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="container">
          <div className="section-header">
            <h2>💰 Simple Pricing</h2>
            <p>Choose the plan that works for you</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Free</h3>
                <div className="price">$0<span>/month</span></div>
              </div>
              <ul className="pricing-features">
                <li>✓ 1 Resume</li>
                <li>✓ Basic Templates</li>
                <li>✓ PDF Download</li>
                <li>✓ Email Support</li>
              </ul>
              <button className="btn-pricing" onClick={onSignUpClick}>Get Started</button>
            </div>
            <div className="pricing-card popular">
              <div className="popular-badge">Most Popular</div>
              <div className="pricing-header">
                <h3>Pro</h3>
                <div className="price">$9.99<span>/month</span></div>
              </div>
              <ul className="pricing-features">
                <li>✓ Unlimited Resumes</li>
                <li>✓ All Templates</li>
                <li>✓ AI Content Assistant</li>
                <li>✓ ATS Optimization</li>
                <li>✓ Priority Support</li>
                <li>✓ Custom Branding</li>
              </ul>
              <button className="btn-pricing primary" onClick={onSignUpClick}>Start Pro Trial</button>
            </div>
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Enterprise</h3>
                <div className="price">$29.99<span>/month</span></div>
              </div>
              <ul className="pricing-features">
                <li>✓ Everything in Pro</li>
                <li>✓ Team Collaboration</li>
                <li>✓ Custom Templates</li>
                <li>✓ API Access</li>
                <li>✓ Dedicated Support</li>
                <li>✓ Advanced Analytics</li>
              </ul>
              <button className="btn-pricing" onClick={onSignUpClick}>Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="faqs-section">
        <div className="container">
          <div className="section-header">
            <h2>❓ Frequently Asked Questions</h2>
            <p>Everything you need to know about ResumePro AI</p>
          </div>
          <div className="faqs-container">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">{activeFaq === index ? '−' : '+'}</span>
                </button>
                <div className={`faq-answer ${activeFaq === index ? 'active' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>🎯 Our Mission</h2>
              <p>
                At ResumePro AI, we believe everyone deserves a chance to showcase their talents effectively.
                In today's competitive job market, a great resume can make the difference between getting
                an interview or being overlooked.
              </p>
              <p>
                We're on a mission to democratize career advancement by combining cutting-edge AI technology
                with human-centered design. Our platform empowers job seekers to create compelling resumes
                that highlight their unique strengths and experiences.
              </p>
              <div className="mission-stats">
                <div className="stat">
                  <div className="stat-number">50K+</div>
                  <div className="stat-label">Resumes Created</div>
                </div>
                <div className="stat">
                  <div className="stat-number">95%</div>
                  <div className="stat-label">ATS Success Rate</div>
                </div>
                <div className="stat">
                  <div className="stat-number">4.9★</div>
                  <div className="stat-label">User Rating</div>
                </div>
              </div>
            </div>
            <div className="mission-visual">
              <div className="mission-illustration">
                <div className="mission-icon">🚀</div>
                <div className="mission-elements">
                  <div className="element element-1">🤖 AI</div>
                  <div className="element element-2">📄 Resume</div>
                  <div className="element element-3">💼 Career</div>
                  <div className="element element-4">🎯 Success</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="social-section">
        <div className="container">
          <div className="social-header">
            <h3>Follow Us on Social Media</h3>
            <p>Stay updated with our latest features and success stories</p>
          </div>
          <div className="social-links">
            <a href="https://linkedin.com/company/resumepro-ai" target="_blank" rel="noopener noreferrer" className="social-link linkedin" title="LinkedIn">
              <span className="social-icon">🔷</span>
              <span className="social-name">LinkedIn</span>
            </a>
            <a href="https://github.com/resumepro" target="_blank" rel="noopener noreferrer" className="social-link github" title="GitHub">
              <span className="social-icon">⚫</span>
              <span className="social-name">GitHub</span>
            </a>
            <a href="https://google.com" target="_blank" rel="noopener noreferrer" className="social-link google" title="Google">
              <span className="social-icon">🔵</span>
              <span className="social-name">Google</span>
            </a>
            <a href="https://twitter.com/resumepro" target="_blank" rel="noopener noreferrer" className="social-link twitter" title="Twitter">
              <span className="social-icon">🐦</span>
              <span className="social-name">Twitter</span>
            </a>
            <a href="https://facebook.com/resumepro" target="_blank" rel="noopener noreferrer" className="social-link facebook" title="Facebook">
              <span className="social-icon">📘</span>
              <span className="social-name">Facebook</span>
            </a>
            <a href="https://instagram.com/resumepro" target="_blank" rel="noopener noreferrer" className="social-link instagram" title="Instagram">
              <span className="social-icon">📸</span>
              <span className="social-name">Instagram</span>
            </a>
            <a href="https://youtube.com/@resumepro" target="_blank" rel="noopener noreferrer" className="social-link youtube" title="YouTube">
              <span className="social-icon">▶️</span>
              <span className="social-name">YouTube</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="welcome-footer">
        <div className="footer-content">
          <p>© 2025 Mohd Arsalan. Making resume building effortless.</p>
          <div className="footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/contact">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Welcome;
