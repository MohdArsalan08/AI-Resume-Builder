import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';

function Navbar({ onLoginClick, onSignUpClick, onLogout, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // PWA install prompt
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallBtn, setShowInstallBtn] = useState(true); // always render
  const [installMessage, setInstallMessage] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!user);

    // if already running in standalone mode, we can optionally change label
    const checkStandalone = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
      if (isStandalone) {
        setInstallMessage('already running as PWA');
        setShowInstallBtn(false);
      }
    };
    checkStandalone();

    const handler = (e) => {
      console.log('beforeinstallprompt fired');
      setInstallMessage('beforeinstallprompt event received');
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);

    const installedHandler = () => {
      console.log('app installed');
      setInstallMessage('appinstalled event fired');
      setShowInstallBtn(false);
    };
    window.addEventListener('appinstalled', installedHandler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      console.log('PWA install choice', choice);
      setDeferredPrompt(null);
      setShowInstallBtn(false);
    } else {
      // fallback instructions
      alert('This app is installable via your browser menu (e.g. "Add to Home Screen" on mobile or "Install" in Chrome/Edge). Make sure you are on HTTPS/localhost and refresh if necessary.');
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    onLogout?.();
    setIsMenuOpen(false);
  };

  const navItems = [
    { label: 'Features', action: 'features' },
    { label: 'Success Stories', action: 'success' },
    { label: 'Demo', action: 'demo' },
    { label: 'Pricing', action: 'pricing' },
    { label: 'FAQs', action: 'faqs' },
    { label: 'Our Mission', action: 'mission' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          {/* show favicon then main logo image */}
          <img src="/favicon.png" alt="favicon" className="favicon" />
          <span className="logo-text">AI Resume Builder</span>
        </div>

        {/* Hamburger Menu */}
        <div 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation Items */}
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            {navItems.map((item, index) => (
              <li key={index} className="nav-item">
                <button 
                  className="nav-link"
                  onClick={() => {
                    onNavigate?.(item.action);
                    setIsMenuOpen(false);
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Auth Buttons - Mobile */}
          <div className="auth-buttons-mobile">
            {isLoggedIn ? (
              <button className="btn-logout" onClick={handleLogout}>Logout</button>
            ) : (
              <>
                {showInstallBtn && (
                  <button className="btn-install" onClick={handleInstallClick}>Install</button>
                )}
                <button className="btn-login" onClick={() => { onLoginClick?.(); setIsMenuOpen(false); }}>Login</button>
                <button className="btn-signup" onClick={() => { onSignUpClick?.(); setIsMenuOpen(false); }}>Sign Up</button>
              </>
            )}
          </div>
        </div>

        {/* Auth Buttons - Desktop */}
        <div className="auth-buttons-desktop">
          {showInstallBtn && (
            <button className="btn-install" onClick={handleInstallClick}>Install App</button>
          )}
          {installMessage && <div className="install-status">{installMessage}</div>}
          {isLoggedIn ? (
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <button className="btn-login" onClick={onLoginClick}>Login</button>
              <button className="btn-signup" onClick={onSignUpClick}>Sign Up</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
