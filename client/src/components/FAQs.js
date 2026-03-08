import React, { useState } from 'react';
import '../styles/FAQs.css';

function FAQs() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    {
      question: 'How does ResumePro AI work?',
      answer: 'ResumePro AI uses artificial intelligence to help you create professional resumes. Simply input your information, and our AI will suggest improvements, optimize for ATS, and help you tailor your resume to specific job descriptions.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, we use enterprise-grade encryption to protect your data. All your resumes and personal information are stored securely on our cloud servers and are never shared with third parties.'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Absolutely! You can cancel your subscription at any time without penalties. Your resumes will remain accessible for download.'
    },
    {
      question: 'What file formats does ResumePro support?',
      answer: 'We support downloading in PDF, Word (.docx), Google Docs, JSON, and plain text formats. You can also edit your resume directly in our online editor.'
    },
    {
      question: 'How does job optimization work?',
      answer: 'Paste a job description, and our AI analyzes it to identify key skills and keywords. It then suggests modifications to your resume to better match the job requirements while keeping your experience authentic.'
    },
    {
      question: 'Does the free plan have limitations?',
      answer: 'The free plan includes 1 resume with basic templates and PDF download. Premium features like ATS optimization, job optimizer, and multiple resumes require a paid subscription.'
    },
    {
      question: 'How accurate is the interview prep?',
      answer: 'Our interview prep is based on real industry questions and powered by AI feedback. Users report significant improvements in confidence and interview performance.'
    },
    {
      question: 'Can I use ResumePro for different job roles?',
      answer: 'Yes! You can create multiple resumes tailored to different job roles and industries. Our job optimizer helps you customize each resume to specific opportunities.'
    },
    {
      question: 'Is there a mobile app?',
      answer: 'Currently, ResumePro AI is available via web browser on desktop and mobile. We have mobile apps coming soon for iOS and Android.'
    },
    {
      question: 'How do I get customer support?',
      answer: 'You can reach our support team via email (support@resumepro.ai), live chat, or phone (available for Elite plan members).'
    }
  ];

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="faqs-container">
      <div className="faqs-header">
        <h1>❓ Frequently Asked Questions</h1>
        <p>Find answers to common questions</p>
      </div>

      <div className="faqs-list">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`faq-item ${expandedIndex === index ? 'expanded' : ''}`}
          >
            <button 
              className="faq-question"
              onClick={() => toggleExpand(index)}
            >
              <span>{faq.question}</span>
              <span className="toggle-icon">{expandedIndex === index ? '−' : '+'}</span>
            </button>
            {expandedIndex === index && (
              <div className="faq-answer">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="faqs-contact">
        <h3>Still have questions?</h3>
        <p>Contact us at support@resumepro.ai or call +1-800-RESUME</p>
      </div>
    </div>
  );
}

export default FAQs;
