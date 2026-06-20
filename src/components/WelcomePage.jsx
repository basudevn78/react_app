import React from 'react';

/**
 * WelcomePage component - This is the landing screen.
 * It shows the title "Welcome to PopX", a short description, and two navigation buttons.
 *
 * @param {Object} props
 * @param {Function} props.onNavigate - Function to switch pages
 */
function WelcomePage({ onNavigate }) {
  return (
    <div className="page welcome-page">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-desc">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>

      <button 
        className="btn btn-primary" 
        onClick={() => onNavigate('register')}
      >
        Create Account
      </button>

      <button 
        className="btn btn-secondary" 
        onClick={() => onNavigate('login')}
      >
        Already Registered? Login
      </button>
    </div>
  );
}

export default WelcomePage;
