import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import './ResumePreview.css';

const ATS_KEYWORDS = {
  technical: ['Python', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'SQL', 'Java', 'C++', 'AWS', 'Azure'],
  management: ['Leadership', 'Team Lead', 'Project Manager', 'Strategy', 'Budget', 'Planning'],
  action: ['Developed', 'Implemented', 'Created', 'Led', 'Designed', 'Built', 'Managed', 'Optimized'],
};

const calculateATSScore = (formData) => {
  let score = 0;
  let feedback = [];
  let keywords = [];
  let missingKeywords = [];

  if (!formData) {
    return {
      score: 0,
      feedback: ['⚠️ Please fill in your resume information'],
      keywords: [],
      missingKeywords: []
    };
  }

  // Check professional information
  if (formData.fullName) score += 5;
  else feedback.push('❌ Add your full name');

  if (formData.email) score += 5;
  else feedback.push('❌ Add your email');

  if (formData.phone) score += 5;
  else feedback.push('❌ Add your phone number');

  // Check professional summary
  if (formData.summary && formData.summary.length > 30) {
    score += 10;
  } else if (formData.summary) {
    feedback.push('⚠️ Professional summary should be longer (at least 30 characters)');
    score += 5;
  } else {
    feedback.push('⚠️ Add a professional summary');
  }

  // Check work experience
  if (formData.experience && formData.experience.length > 0) {
    const validExperience = formData.experience.filter(
      (exp) => exp && exp.company && exp.position && exp.duration && exp.description
    ).length;
    score += Math.min(validExperience * 10, 25);
    if (validExperience === 0) {
      feedback.push('⚠️ Add detailed work experience');
    }

    // Check for action verbs
    const allExp = formData.experience.map(e => e.description || '').join(' ');
    const actionVerbCount = ATS_KEYWORDS.action.filter(verb => allExp.includes(verb)).length;
    if (actionVerbCount > 0) {
      score += Math.min(actionVerbCount * 2, 5);
      feedback.push(`✅ Found ${actionVerbCount} strong action verbs`);
    } else {
      feedback.push('💡 Tip: Use action verbs like "Developed", "Led", "Created"');
    }

    // Find used keywords
    ATS_KEYWORDS.technical.forEach(kw => {
      if (allExp.includes(kw)) keywords.push(kw);
    });
  } else {
    feedback.push('⚠️ Add work experience');
  }

  // Check education
  if (formData.education && formData.education.length > 0) {
    const validEducation = formData.education.filter(
      (edu) => edu && edu.school && edu.degree && edu.field && edu.year
    ).length;
    score += Math.min(validEducation * 10, 15);
  } else {
    feedback.push('⚠️ Add education details');
  }

  // Check skills
  if (formData.skills && formData.skills.trim().length > 0) {
    const skillCount = formData.skills.split(',').length;
    score += Math.min(skillCount * 2, 20);
    
    // Match with ATS keywords
    const skillsText = formData.skills.toLowerCase();
    ATS_KEYWORDS.technical.forEach(kw => {
      if (skillsText.includes(kw.toLowerCase())) {
        if (!keywords.includes(kw)) keywords.push(kw);
      } else {
        if (!missingKeywords.includes(kw)) missingKeywords.push(kw);
      }
    });
  } else {
    feedback.push('⚠️ Add technical skills');
  }

  // Check certifications
  if (formData.certifications && formData.certifications.trim().length > 0) {
    score += 5;
  }

  // Bonus points for completeness
  if (score >= 80) {
    feedback.unshift('✅ Great! Your resume is ATS-optimized');
  } else if (score >= 60) {
    feedback.unshift('📈 Good! Room for improvement');
  } else {
    feedback.unshift('⚡ Keep improving!');
  }

  return { 
    score: Math.min(score, 100), 
    feedback, 
    keywords: keywords.slice(0, 5),
    missingKeywords: missingKeywords.slice(0, 5)
  };
};

const ResumePreview = ({ formData, onBack, onGenerateAI }) => {
  const [atsScore, setAtsScore] = useState(0);
  const [feedback, setFeedback] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [missingKeywords, setMissingKeywords] = useState([]);
  const [suggestions, setSuggestions] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('preview');

  useEffect(() => {
    if (!formData) {
      console.warn('No formData provided to ResumePreview');
      setFeedback(['⚠️ Please fill in your resume information']);
      return;
    }
    const { score, feedback, keywords, missingKeywords } = calculateATSScore(formData);
    setAtsScore(score);
    setFeedback(feedback);
    setKeywords(keywords);
    setMissingKeywords(missingKeywords);
  }, [formData]);

  const handleGenerateSuggestions = async () => {
    setLoading(true);
    try {
      const prompt = `Analyze this resume and provide detailed suggestions to improve it:\n\nName: ${formData?.fullName || 'Candidate'}\nEmail: ${formData?.email || ''}\nPhone: ${formData?.phone || ''}\n\nProfessional Summary: ${formData?.summary || ''}\n\nWork Experience:\n${formData?.experience?.map(e => `${e.position} at ${e.company} (${e.duration}): ${e.description}`).join('\n\n') || 'Not provided'}\n\nEducation:\n${formData?.education?.map(e => `${e.degree} in ${e.field} from ${e.school} (${e.year})`).join(', ') || 'Not provided'}\n\nSkills: ${formData?.skills || 'Not provided'}\n\nProvide:\n1. Top 5 improvements for ATS optimization\n2. Keywords to add\n3. Phrases to strengthen\n4. Action verbs to use`;
      
      const response = await axios.post('/api/gpt/generate', { prompt });
      setSuggestions(response.data.output);
      Swal.fire({
        icon: 'success',
        title: 'AI Suggestions Generated!',
        text: 'Check the suggestions below to improve your resume',
        confirmButtonColor: '#10b981',
        timer: 3000
      });
    } catch (err) {
      setSuggestions('Error fetching suggestions. Please check your OpenAI API key.');
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Could not generate suggestions. Check your API key.',
        confirmButtonColor: '#ef4444'
      });
    }
    setLoading(false);
  };

  const handleDownloadPDF = () => {
    Swal.fire({
      icon: 'info',
      title: 'Downloading...',
      text: 'Your resume will be saved as a PDF. Use your browser print dialog.',
      confirmButtonColor: '#2563eb'
    });
    window.print();
  };

  const handleSaveResume = async () => {
    try {
      await axios.post('/api/resumes', {
        name: formData.fullName,
        email: formData.email,
        content: JSON.stringify(formData),
      });
      Swal.fire({
        icon: 'success',
        title: 'Resume Saved!',
        text: 'Your resume has been saved to the database',
        confirmButtonColor: '#10b981',
        timer: 2500
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to save resume. Please try again.',
        confirmButtonColor: '#ef4444'
      });
    }
  };

  if (!formData) {
    return (
      <div className="resume-preview-container">
        <button onClick={onBack} className="btn-back">
          ← Back to Editor
        </button>
        <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
          <h2>📋 Resume Preview</h2>
          <p>Please fill in your resume information and try again.</p>
          <button onClick={onBack} className="btn-preview" style={{ marginTop: '20px' }}>
            Go Back and Fill Resume
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="resume-preview-container">
      <button onClick={onBack} className="btn-back">
        ← Back to Editor
      </button>

      <div className="tabs-container">
        <button 
          className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          📄 Resume Preview
        </button>
        <button 
          className={`tab-btn ${activeTab === 'analysis' ? 'active' : ''}`}
          onClick={() => setActiveTab('analysis')}
        >
          📊 ATS Analysis
        </button>
        <button 
          className={`tab-btn ${activeTab === 'keywords' ? 'active' : ''}`}
          onClick={() => setActiveTab('keywords')}
        >
          🔑 Keywords
        </button>
      </div>

      {activeTab === 'preview' && (
        <>
          <div className="ats-score-box">
            <div className="score-circle">
              <div className="score-number">{atsScore}</div>
              <div className="score-label">ATS Score</div>
            </div>
            <div className="score-feedback">
              {feedback.map((item, idx) => (
                <div key={idx} className="feedback-item">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div id="resume-preview" className="resume-preview">
            <div className="resume-header">
              <h1>{formData.fullName || 'Your Name'}</h1>
              <div className="contact-info">
                {formData.email && <span>📧 {formData.email}</span>}
                {formData.phone && <span>📱 {formData.phone}</span>}
                {formData.location && <span>📍 {formData.location}</span>}
              </div>
            </div>

            {formData.summary && (
              <div className="resume-section">
                <h2>Professional Summary</h2>
                <p>{formData.summary}</p>
              </div>
            )}

            {formData.experience && formData.experience.length > 0 && (
              <div className="resume-section">
                <h2>Work Experience</h2>
                {formData.experience.map((exp, idx) => (
                  (exp.company || exp.position) && (
                    <div key={idx} className="resume-entry">
                      <div className="entry-header">
                        <strong>{exp.position || 'Position'}</strong>
                        <span>{exp.duration}</span>
                      </div>
                      <div className="entry-subheader">{exp.company}</div>
                      {exp.description && <p>{exp.description}</p>}
                    </div>
                  )
                ))}
              </div>
            )}

            {formData.education && formData.education.length > 0 && (
              <div className="resume-section">
                <h2>Education</h2>
                {formData.education.map((edu, idx) => (
                  (edu.school || edu.degree) && (
                    <div key={idx} className="resume-entry">
                      <div className="entry-header">
                        <strong>{edu.degree || 'Degree'}</strong>
                        <span>{edu.year}</span>
                      </div>
                      <div className="entry-subheader">{edu.school}</div>
                      {edu.field && <p>{edu.field}</p>}
                    </div>
                  )
                ))}
              </div>
            )}

            {formData.skills && (
              <div className="resume-section">
                <h2>Skills</h2>
                <div className="skills-list">
                  {formData.skills.split(',').map((skill, idx) => (
                    <span key={idx} className="skill-tag">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {formData.certifications && (
              <div className="resume-section">
                <h2>Certifications</h2>
                <div className="certifications-list">
                  {formData.certifications.split(',').map((cert, idx) => (
                    <div key={idx} className="cert-item">
                      🏆 {cert.trim()}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'analysis' && (
        <div className="analysis-section">
          <h2>📊 Advanced ATS Analysis</h2>
          
          <div className="analysis-grid">
            <div className="analysis-box">
              <h3>✅ Strengths</h3>
              <ul>
                {formData.fullName && <li>Professional contact information</li>}
                {formData.summary && formData.summary.length > 50 && <li>Comprehensive professional summary</li>}
                {formData.experience.length > 1 && <li>Multiple work experiences</li>}
                {formData.skills && formData.skills.split(',').length > 5 && <li>Good number of skills listed</li>}
              </ul>
            </div>

            <div className="analysis-box">
              <h3>🔧 Areas to Improve</h3>
              <ul>
                {atsScore < 60 && <li>Increase overall completeness</li>}
                {formData.experience.every(e => !e.description) && <li>Add detailed job descriptions</li>}
                {missingKeywords.length > 0 && <li>Add more technical keywords</li>}
                {!formData.summary && <li>Write a stronger professional summary</li>}
              </ul>
            </div>
          </div>

          <div className="action-buttons">
            <button onClick={handleSaveResume} className="btn-action btn-save">
              💾 Save Resume
            </button>
            <button onClick={handleDownloadPDF} className="btn-action btn-download">
              📥 Download as PDF
            </button>
            <button onClick={handleGenerateSuggestions} className="btn-action btn-ai" disabled={loading}>
              ✨ {loading ? 'Getting AI Suggestions...' : 'Get AI Suggestions'}
            </button>
          </div>

          {suggestions && (
            <div className="ai-suggestions">
              <h3>🤖 AI Suggestions for Improvement</h3>
              <div className="suggestions-content">{suggestions}</div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'keywords' && (
        <div className="keywords-section">
          <h2>🔑 ATS Keywords Analysis</h2>

          {keywords.length > 0 && (
            <div className="keywords-box found-keywords">
              <h3>✅ Found Keywords ({keywords.length})</h3>
              <div className="keywords-list">
                {keywords.map((kw, idx) => (
                  <span key={idx} className="keyword-tag found">
                    {kw}
                  </span>
                ))}
              </div>
              <p className="keyword-hint">Great! These keywords help your resume pass ATS</p>
            </div>
          )}

          {missingKeywords.length > 0 && (
            <div className="keywords-box missing-keywords">
              <h3>💡 Recommended Keywords to Add</h3>
              <div className="keywords-list">
                {missingKeywords.map((kw, idx) => (
                  <span key={idx} className="keyword-tag missing">
                    + {kw}
                  </span>
                ))}
              </div>
              <p className="keyword-hint">Consider adding these keywords if relevant to your experience</p>
            </div>
          )}

          <div className="keyword-tips">
            <h3>💡 Keyword Tips</h3>
            <ul>
              <li>✓ Match keywords from job description</li>
              <li>✓ Use industry-specific terminology</li>
              <li>✓ Include software/tool names you've used</li>
              <li>✓ Add certifications and programming languages</li>
              <li>✓ Use consistent terminology across resume</li>
              <li>✓ Avoid keyword stuffing - keep it natural</li>
            </ul>
          </div>

          <div className="action-buttons">
            <button onClick={onBack} className="btn-action btn-back-full">
              ← Go Back and Edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumePreview;
