import React from 'react';

/**
 * ProfilePage component - Renders the Account Settings screen.
 *
 * @param {Object} props
 * @param {Object} props.user - The registered/logged-in user details
 * @param {string} props.user.name - The name of the user
 * @param {string} props.user.email - The email of the user
 * @param {Function} props.onLogout - Callback to log out and go to welcome screen
 */
function ProfilePage({ user, onLogout }) {
  return (
    <div className="page" style={{ padding: 0 }}>
      {/* Header Bar */}
      <div className="profile-header" onClick={onLogout} style={{ cursor: 'pointer' }} title="Go back to Welcome screen">
        Account Settings
      </div>

      <div className="profile-body">
        {/* Profile Card with Avatar and Details */}
        <div className="profile-card">
          <div className="avatar-container">
            <div className="avatar-placeholder">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
            <div className="camera-icon" title="Change photo">
              {/* Camera SVG Icon */}
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4h3l2-3h6l2 3h3c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm8 3c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z"/>
              </svg>
            </div>
          </div>

          <div className="profile-info">
            <h3 className="profile-name">{user?.name || 'Marry Doe'}</h3>
            <span className="profile-email">{user?.email || 'Marry@Gmail.com'}</span>
          </div>
        </div>

        {/* Bio/Description */}
        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        {/* Dotted lines and space */}
        <div className="dotted-line"></div>
        
        <div className="profile-bottom-space">
          <div></div>
          <div className="dotted-line"></div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
