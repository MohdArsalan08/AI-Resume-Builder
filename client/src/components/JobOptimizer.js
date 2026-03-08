import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import './JobOptimizer.css';

const JobOptimizer = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [matchScore, setMatchScore] = useState(0);

  const handleAnalyze = async () => {
    if (!jobDescription || !resumeText) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Information',
        text: 'Please provide both job description and resume',
        confirmButtonColor: '#667eea'
      });
      return;
    }

    setLoading(true);
    try {
      const prompt = `You are an ATS expert. Analyze how well this resume matches the job description.

Job Description:
${jobDescription}

Resume:
${resumeText}

Provide:
1. Match Score (0-100)
2. Top 5 matching skills/experience
3. Top 5 gaps/missing skills
4. Specific recommendations to improve match
5. Keywords to add to resume
6. Action items to increase match score

Format as clear, actionable feedback.`;

      const response = await axios.post('/api/gpt/generate', { prompt });
      setAnalysis(response.data.output);
      
      // Extract score from response (simple extraction)
      const scoreMatch = response.data.output.match(/\d+/);
      if (scoreMatch) {
        setMatchScore(Math.min(parseInt(scoreMatch[0]), 100));
      }
      
      Swal.fire({
        icon: 'success',
        title: 'Analysis Complete!',
        text: 'Your resume match has been analyzed. Check the results below.',
        confirmButtonColor: '#10b981',
        timer: 2500
      });
    } catch (err) {
      setAnalysis('Error analyzing. Please check your OpenAI API key.');
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to analyze. Check your OpenAI API key.',
        confirmButtonColor: '#ef4444'
      });
    }
    setLoading(false);
  };

  return (
    <div className="job-optimizer">
      <div className="optimizer-header">
        <h2>🎯 Job Description Optimizer</h2>
        <p>Match your resume to specific job postings</p>
      </div>

      <div className="optimizer-grid">
        <div className="optimizer-input">
          <label>Paste Job Description</label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the entire job description here..."
            rows={10}
          ></textarea>
        </div>

        <div className="optimizer-input">
          <label>Paste Your Resume Text</label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Copy and paste your resume text here..."
            rows={10}
          ></textarea>
        </div>
      </div>

      <button onClick={handleAnalyze} className="btn-analyze" disabled={loading}>
        {loading ? '⏳ Analyzing...' : '🔍 Analyze Match'}
      </button>

      {matchScore > 0 && (
        <div className="match-score-box">
          <div className="match-circle">
            <div className="match-number">{matchScore}%</div>
            <div className="match-label">Match</div>
          </div>
          <div className="match-interpretation">
            {matchScore >= 80 && '✅ Excellent! You\'re a great fit'}
            {matchScore >= 60 && matchScore < 80 && '📈 Good match! Some improvements needed'}
            {matchScore >= 40 && matchScore < 60 && '⚠️ Partial match. Update resume to improve'}
            {matchScore < 40 && '❌ Low match. Consider if this role aligns with your skills'}
          </div>
        </div>
      )}

      {analysis && (
        <div className="analysis-results">
          <h3>📊 Detailed Analysis</h3>
          <div className="analysis-content">
            {analysis}
          </div>
        </div>
      )}
    </div>
  );
};

export default JobOptimizer;
