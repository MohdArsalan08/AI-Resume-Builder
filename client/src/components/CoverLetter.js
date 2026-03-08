import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import './CoverLetter.css';

const CoverLetter = ({ resumeData }) => {
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!jobTitle || !company || !jobDescription) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Information',
        text: 'Please fill in job title, company, and job description',
        confirmButtonColor: '#667eea'
      });
      return;
    }

    setLoading(true);
    try {
      const prompt = `Write a professional cover letter for the following position:

Job Title: ${jobTitle}
Company: ${company}
Job Description: ${jobDescription}

Candidate Information:
Name: ${resumeData?.fullName || 'Candidate'}
Email: ${resumeData?.email || ''}
Phone: ${resumeData?.phone || ''}

Professional Summary: ${resumeData?.summary || ''}

Recent Experience:
${resumeData?.experience?.map(e => `${e.position} at ${e.company} - ${e.description}`).join('\n\n') || 'Not provided'}

Education:
${resumeData?.education?.map(e => `${e.degree} in ${e.field} from ${e.school}`).join(', ') || 'Not provided'}

Skills: ${resumeData?.skills || 'Not provided'}

Generate a compelling, professional cover letter that:
1. Shows genuine interest in the company
2. Highlights relevant experience and skills
3. Demonstrates understanding of the role
4. Is formatted professionally
5. Is 3-4 paragraphs long
6. Includes proper greeting and closing
7. Uses action verbs and specific examples`;

      const response = await axios.post('/api/gpt/generate', { prompt });
      setCoverLetter(response.data.output);
      Swal.fire({
        icon: 'success',
        title: 'Cover Letter Generated!',
        text: 'Your personalized cover letter is ready. Review and customize if needed.',
        confirmButtonColor: '#10b981',
        timer: 2500
      });
    } catch (err) {
      setCoverLetter('Error generating cover letter. Please check your OpenAI API key.');
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to generate cover letter.',
        confirmButtonColor: '#ef4444'
      });
    }
    setLoading(false);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([coverLetter], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${company}_cover_letter.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    Swal.fire({
      icon: 'success',
      title: 'Downloaded!',
      text: 'Cover letter saved to your downloads folder',
      confirmButtonColor: '#2563eb',
      timer: 2000
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter);
    Swal.fire({
      icon: 'success',
      title: 'Copied!',
      text: 'Cover letter copied to clipboard',
      confirmButtonColor: '#10b981',
      timer: 1500,
      toast: true,
      position: 'top-end'
    });
  };

  return (
    <div className="cover-letter-builder">
      <div className="cover-letter-header">
        <h2>📝 AI Cover Letter Generator</h2>
        <p>Generate professional cover letters tailored to specific jobs</p>
      </div>

      <div className="cover-letter-inputs">
        <div className="input-group">
          <label>Job Title</label>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g., Senior Frontend Developer"
          />
        </div>

        <div className="input-group">
          <label>Company Name</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g., Google, Microsoft, Startup XYZ"
          />
        </div>

        <div className="input-group full">
          <label>Job Description / Requirements</label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description or key requirements here..."
            rows={8}
          ></textarea>
        </div>
      </div>

      <button onClick={handleGenerate} className="btn-generate" disabled={loading}>
        {loading ? '⏳ Generating Cover Letter...' : '✨ Generate Cover Letter'}
      </button>

      {coverLetter && (
        <div className="cover-letter-output">
          <div className="output-header">
            <h3>📄 Your Cover Letter</h3>
            <div className="output-actions">
              <button onClick={handleCopy} className="btn-copy">
                📋 Copy
              </button>
              <button onClick={handleDownload} className="btn-download">
                📥 Download
              </button>
            </div>
          </div>

          <div className="cover-letter-content">
            {coverLetter}
          </div>

          <div className="cover-letter-tips">
            <h4>💡 Tips for Using Your Cover Letter</h4>
            <ul>
              <li>✓ Proofread carefully before sending</li>
              <li>✓ Personalize with specific details about the company</li>
              <li>✓ Keep it to one page</li>
              <li>✓ Use the same font and formatting as your resume</li>
              <li>✓ Address it to the hiring manager if possible</li>
              <li>✓ Include a call to action at the end</li>
              <li>✓ Save as PDF when submitting</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoverLetter;
