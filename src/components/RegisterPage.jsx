import React, { useState } from 'react';

/**
 * RegisterPage component - Renders the registration form.
 *
 * @param {Object} props
 * @param {Function} props.onRegister - Callback to complete registration and log user in
 */
function RegisterPage({ onRegister }) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isAgency, setIsAgency] = useState('yes');

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister({ name: fullName, email: emailAddress });
  };

  return (
    <div className="page">
      <h2 className="form-title">Create your<br />PopX account</h2>
      
      <form onSubmit={handleSubmit} className="form-container" style={{ flex: 1 }}>
        {/* Full Name Input */}
        <div className="input-group">
          <label className="input-label">
            Full Name<span className="asterisk">*</span>
          </label>
          <input
            type="text"
            className="input-field"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        {/* Phone number Input */}
        <div className="input-group">
          <label className="input-label">
            Phone number<span className="asterisk">*</span>
          </label>
          <input
            type="tel"
            className="input-field"
            placeholder="Enter your phone number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
        </div>

        {/* Email address Input */}
        <div className="input-group">
          <label className="input-label">
            Email address<span className="asterisk">*</span>
          </label>
          <input
            type="email"
            className="input-field"
            placeholder="Enter your email address"
            value={emailAddress}
            onChange={(e) => setEmailAddress(e.target.value)}
            required
          />
        </div>

        {/* Password Input */}
        <div className="input-group">
          <label className="input-label">
            Password<span className="asterisk">*</span>
          </label>
          <input
            type="password"
            className="input-field"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Company name Input */}
        <div className="input-group">
          <label className="input-label">
            Company name
          </label>
          <input
            type="text"
            className="input-field"
            placeholder="Enter your company name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>

        {/* Radio Button for Agency */}
        <div className="radio-section">
          <span className="radio-label-heading">
            Are you an Agency?<span className="asterisk">*</span>
          </span>
          <div className="radio-options">
            <label className="radio-option">
              <input
                type="radio"
                name="agency"
                value="yes"
                className="radio-input"
                checked={isAgency === 'yes'}
                onChange={() => setIsAgency('yes')}
              />
              <span className="radio-custom"></span>
              Yes
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="agency"
                value="no"
                className="radio-input"
                checked={isAgency === 'no'}
                onChange={() => setIsAgency('no')}
              />
              <span className="radio-custom"></span>
              No
            </label>
          </div>
        </div>

        {/* Submit button */}
        <div className="register-submit-btn">
          <button type="submit" className="btn btn-primary">
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegisterPage;
