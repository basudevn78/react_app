import React, { useState } from 'react';

/**
 * LoginPage component - Renders the sign-in form.
 *
 * @param {Object} props
 * @param {Function} props.onLogin - Callback function when user logs in successfully
 */
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({
      name: 'Marry Doe',
      email: email
    });
  };

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="page">
      <div>
        <h2 className="form-title">Signin to your<br />PopX account</h2>
        <p className="form-desc">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>

      <form onSubmit={handleSubmit} className="form-container">
        {/* Email Field */}
        <div className="input-group">
          <label className="input-label">Email Address</label>
          <input
            type="email"
            className="input-field"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password Field */}
        <div className="input-group">
          <label className="input-label">Password</label>
          <input
            type="password"
            className="input-field"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className={`btn ${isFormValid ? 'btn-primary' : 'btn-disabled'}`}
          style={{ marginTop: '10px' }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
