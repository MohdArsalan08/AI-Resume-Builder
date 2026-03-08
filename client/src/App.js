import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Welcome from './components/Welcome';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ResumeBuilder from './components/ResumeBuilder';
import ResumePreview from './components/ResumePreview';
import JobOptimizer from './components/JobOptimizer';
import CoverLetter from './components/CoverLetter';
import InterviewPrep from './components/InterviewPrep';
import Features from './components/Features';
import SuccessStories from './components/SuccessStories';
import Demo from './components/Demo';
import Pricing from './components/Pricing';
import FAQs from './components/FAQs';
import OurMission from './components/OurMission';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [resumeData, setResumeData] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is already logged in on app start
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setIsAuthenticated(true);
    }
  }, []);

  const handlePreview = (formData) => {
    setResumeData(formData);
    setCurrentView('preview');
  };

  const handleBack = () => {
    setCurrentView('builder');
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const navigationViews = ['dashboard', 'builder', 'preview', 'optimizer', 'cover-letter', 'interview'];
  const navLabels = {
    dashboard: '📊 Dashboard',
    builder: '📝 Resume Builder',
    preview: '👁️ Preview & ATS',
    optimizer: '🎯 Job Optimizer',
    'cover-letter': '📄 Cover Letter',
    interview: '🎤 Interview Prep'
  };

  // If not authenticated, show welcome page
  if (!isAuthenticated) {
    return (
      <div className="App">
        <Welcome 
          onLoginClick={() => setShowLogin(true)}
          onSignUpClick={() => setShowSignUp(true)}
        />

        {showLogin && (
          <Login 
            onClose={() => setShowLogin(false)}
            onLoginSuccess={() => {
              setIsAuthenticated(true);
              setShowLogin(false);
            }}
            onSignUpClick={() => {
              setShowLogin(false);
              setShowSignUp(true);
            }}
          />
        )}

        {showSignUp && (
          <SignUp 
            onClose={() => setShowSignUp(false)}
            onLoginClick={() => {
              setShowSignUp(false);
              setShowLogin(true);
            }}
            onSignUpSuccess={() => setIsAuthenticated(true)}
          />
        )}
      </div>
    );
  }

  // If authenticated, show main app
  return (
    <div className="App">
      <Navbar 
        onLoginClick={() => setShowLogin(true)} 
        onSignUpClick={() => setShowSignUp(true)}
        onLogout={() => setIsAuthenticated(false)}
        onNavigate={handleNavigate}
      />
      
      {showLogin && (
        <Login 
          onClose={() => setShowLogin(false)}
          onLoginSuccess={() => {
            console.log('User logged in successfully');
          }}
          onSignUpClick={() => {
            setShowLogin(false);
            setShowSignUp(true);
          }}
        />
      )}

      {showSignUp && (
        <SignUp 
          onClose={() => setShowSignUp(false)}
          onLoginClick={() => {
            setShowSignUp(false);
            setShowLogin(true);
          }}
          onSignUpSuccess={() => setIsAuthenticated(true)}
        />
      )}
      
      {!['features', 'success', 'demo', 'pricing', 'faqs', 'mission', 'dashboard'].includes(currentView) && (
        <>
          <header className="App-header">
            <div className="header-content">
              <h1>🚀 AI Resume Builder</h1>
              <p>Create Professional, ATS-Friendly Resumes in Minutes</p>
            </div>
          </header>

          <nav className="App-nav">
            <div className="nav-container">
              {navigationViews.filter(v => !['features', 'success', 'demo', 'pricing', 'faqs', 'mission', 'dashboard'].includes(v)).map((view) => (
                <button
                  key={view}
                  className={`nav-button ${currentView === view ? 'active' : ''}`}
                  onClick={() => handleNavigate(view)}
                >
                  {navLabels[view]}
                </button>
              ))}
            </div>
          </nav>
        </>
      )}

      <main className="App-main">
        {currentView === 'dashboard' && (
          <div className="dashboard">
            <Features />
            <SuccessStories />
            <Demo />
            <Pricing />
            <FAQs />
            <OurMission />
          </div>
        )}
        {currentView === 'features' && <Features />}
        {currentView === 'success' && <SuccessStories />}
        {currentView === 'demo' && <Demo />}
        {currentView === 'pricing' && <Pricing />}
        {currentView === 'faqs' && <FAQs />}
        {currentView === 'mission' && <OurMission />}
        {currentView === 'builder' && (
          <ResumeBuilder onPreview={handlePreview} />
        )}
        {currentView === 'preview' && (
          <ResumePreview formData={resumeData} onBack={handleBack} />
        )}
        {currentView === 'optimizer' && (
          <JobOptimizer />
        )}
        {currentView === 'cover-letter' && resumeData && (
          <CoverLetter resumeData={resumeData} />
        )}
        {currentView === 'cover-letter' && !resumeData && (
          <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
            <p>Please create a resume first to generate cover letters</p>
            <button
              className="nav-button"
              onClick={() => handleNavigate('builder')}
              style={{ marginTop: '20px' }}
            >
              Create Resume
            </button>
          </div>
        )}
        {currentView === 'interview' && resumeData && (
          <InterviewPrep resumeData={resumeData} />
        )}
        {currentView === 'interview' && !resumeData && (
          <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
            <p>Please create a resume first to prepare for interviews</p>
            <button
              className="nav-button"
              onClick={() => handleNavigate('builder')}
              style={{ marginTop: '20px' }}
            >
              Create Resume
            </button>
          </div>
        )}
      </main>

      <footer className="App-footer">
        <p>Powered by AI Resume Builder • Making Resumes Better Than Canva</p>
      </footer>
    </div>
  );
}

export default App;
