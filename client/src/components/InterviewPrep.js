import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import './InterviewPrep.css';

const InterviewPrep = ({ resumeData }) => {
  const [jobRole, setJobRole] = useState('');
  const [company, setCompany] = useState('');
  const [interviewType, setInterviewType] = useState('general');
  const [questions, setQuestions] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [answers, setAnswers] = useState({});

  const handleGenerate = async () => {
    if (!jobRole) {
      Swal.fire({
        icon: 'warning',
        title: 'Job Role Required',
        text: 'Please enter the job role you are preparing for',
        confirmButtonColor: '#667eea'
      });
      return;
    }

    setLoading(true);
    try {
      const prompt = `Generate 10 common interview questions for a ${jobRole} position${company ? ` at ${company}` : ''}.

The interview type is: ${interviewType}

Candidate background:
- Skills: ${resumeData?.skills || 'Not specified'}
- Experience: ${resumeData?.experience?.length || 0} years
- Latest role: ${resumeData?.experience?.[0]?.position || 'Not specified'}

Generate:
1. 3 Behavioral questions (STAR method questions)
2. 3 Technical questions (${jobRole}-specific)
3. 2 Company/Culture fit questions
4. 2 Situational questions

Format each question as:
Q{number}: Question here?
Category: [Behavioral/Technical/Company/Situational]

Make them challenging but realistic for the role.`;

      const response = await axios.post('/api/gpt/generate', { prompt });
      setQuestions(response.data.output);
      setSelectedQuestion(0);
      Swal.fire({
        icon: 'success',
        title: 'Questions Generated!',
        text: '10 interview questions are ready. Choose a question to practice.',
        confirmButtonColor: '#10b981',
        timer: 2500
      });
    } catch (err) {
      setQuestions('Error generating questions. Please Check your OpenAI API key.');
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to generate questions.',
        confirmButtonColor: '#ef4444'
      });
    }
    setLoading(false);
  };

  const handleGetAnswer = async (question) => {
    if (answers[question]) {
      Swal.fire({
        icon: 'info',
        title: 'Answer Already Generated',
        text: 'Scroll down to see the suggested answer',
        confirmButtonColor: '#2563eb',
        timer: 2000
      });
      return;
    }

    setLoading(true);
    try {
      const prompt = `Provide a great answer (using STAR method if behavioral) to this interview question:

Question: ${question}

Candidate background:
- Name: ${resumeData?.fullName || 'Candidate'}
- Skills: ${resumeData?.skills || ''}
- Experience: ${resumeData?.experience?.map(e => `${e.position} at ${e.company}`).join(', ') || ''}

Provide a 2-3 paragraph answer that:
1. Uses specific examples from their experience
2. Shows skills relevant to the job
3. Demonstrates problem-solving ability
4. Is professional and concise`;

      const response = await axios.post('/api/gpt/generate', { prompt });
      setAnswers({
        ...answers,
        [question]: response.data.output
      });
      Swal.fire({
        icon: 'success',
        title: 'Answer Generated!',
        text: 'Here is a suggested answer using the STAR method.',
        confirmButtonColor: '#10b981',
        timer: 2000
      });
    } catch (err) {
      setAnswers({
        ...answers,
        [question]: 'Error generating answer. Please try again.'
      });
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to generate answer.',
        confirmButtonColor: '#ef4444'
      });
    }
    setLoading(false);
  };

  const questionsArray = questions
    .split('\n\n')
    .filter(q => q.trim().startsWith('Q'))
    .slice(0, 10);

  return (
    <div className="interview-prep">
      <div className="prep-header">
        <h2>💼 Interview Preparation</h2>
        <p>Practice with AI-generated questions and get suggested answers</p>
      </div>

      <div className="prep-inputs">
        <div className="input-group">
          <label>Job Role</label>
          <input
            type="text"
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            placeholder="e.g., Senior Frontend Developer, Product Manager"
          />
        </div>

        <div className="input-group">
          <label>Company (Optional)</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g., Google, Microsoft"
          />
        </div>

        <div className="input-group">
          <label>Interview Type</label>
          <select value={interviewType} onChange={(e) => setInterviewType(e.target.value)}>
            <option value="general">General Technical</option>
            <option value="startup">Startup/Scale-up</option>
            <option value="corporate">Corporate/Enterprise</option>
            <option value="remote">Remote Position</option>
            <option value="management">Management Track</option>
          </select>
        </div>
      </div>

      <button onClick={handleGenerate} className="btn-generate-questions" disabled={loading}>
        {loading ? '⏳ Generating...' : '🎯 Generate Interview Questions'}
      </button>

      {questionsArray.length > 0 && (
        <div className="prep-questions">
          <div className="questions-sidebar">
            <h3>Questions ({questionsArray.length})</h3>
            <div className="questions-list">
              {questionsArray.map((q, idx) => (
                <button
                  key={idx}
                  className={`question-button ${selectedQuestion === idx ? 'active' : ''}`}
                  onClick={() => setSelectedQuestion(idx)}
                >
                  Q{idx + 1}
                  {answers[q] && ' ✓'}
                </button>
              ))}
            </div>
          </div>

          <div className="questions-content">
            {selectedQuestion !== null && (
              <div className="question-detail">
                <div className="question-text">
                  <h3>Question {selectedQuestion + 1}</h3>
                  <p>{questionsArray[selectedQuestion]}</p>
                </div>

                <button
                  onClick={() => handleGetAnswer(questionsArray[selectedQuestion])}
                  className="btn-suggest-answer"
                  disabled={loading || answers[questionsArray[selectedQuestion]]}
                >
                  {answers[questionsArray[selectedQuestion]] ? '📝 See Suggested Answer' : '💡 Get AI Suggestion'}
                </button>

                {answers[questionsArray[selectedQuestion]] && (
                  <div className="suggested-answer">
                    <h4>Suggested Answer:</h4>
                    <p>{answers[questionsArray[selectedQuestion]]}</p>
                  </div>
                )}

                <div className="answer-tips">
                  <h4>💡 Tips for Answering:</h4>
                  <ul>
                    <li>Start with a clear, concise introduction</li>
                    <li>Use STAR method: Situation, Task, Action, Result</li>
                    <li>Include specific numbers and metrics</li>
                    <li>Relate answer back to the job requirements</li>
                    <li>Show enthusiasm for the role and company</li>
                    <li>Practice out loud before the interview</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="prep-tips">
        <h3>🎓 Interview Preparation Checklist</h3>
        <div className="tips-grid">
          <div className="tip-box">
            <h4>📚 Before Interview</h4>
            <ul>
              <li>Research the company thoroughly</li>
              <li>Review the job description</li>
              <li>Practice common questions</li>
              <li>Prepare story examples</li>
              <li>Check technical setup</li>
            </ul>
          </div>

          <div className="tip-box">
            <h4>⏰ During Interview</h4>
            <ul>
              <li>Arrive 5-10 minutes early</li>
              <li>Maintain good posture/eye contact</li>
              <li>Listen carefully to questions</li>
              <li>Take brief notes</li>
              <li>Ask thoughtful questions</li>
            </ul>
          </div>

          <div className="tip-box">
            <h4>🎯 STAR Method</h4>
            <ul>
              <li><strong>Situation:</strong> Set the context</li>
              <li><strong>Task:</strong> What was needed?</li>
              <li><strong>Action:</strong> What did you do?</li>
              <li><strong>Result:</strong> What happened?</li>
              <li><strong>Learning:</strong> What did you learn?</li>
            </ul>
          </div>

          <div className="tip-box">
            <h4>❓ Questions to Ask</h4>
            <ul>
              <li>What does success look like in this role?</li>
              <li>What's the team structure?</li>
              <li>How do you measure performance?</li>
              <li>What's the company culture like?</li>
              <li>What are the next steps?</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;
