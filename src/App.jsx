import { useState } from 'react';
import WelcomePage from './components/WelcomePage';
import RegisterPage from './components/RegisterPage';
import LoginPage from './components/LoginPage';
import ProfilePage from './components/ProfilePage';
import './App.css';

/**
 * Main App Component
 * 
 * Handles page navigation state:
 * - 'welcome': Landing Page
 * - 'login': Signin Page
 * - 'register': Create Account Page
 * - 'profile': Account Settings / Profile Page
 */
function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [user, setUser] = useState({
    name: 'Marry Doe',
    email: 'Marry@Gmail.com',
  });

  // Handle register submission
  const handleRegister = (userDetails) => {
    setUser(userDetails);
    setCurrentPage('profile');
  };

  // Handle login submission
  const handleLogin = (userDetails) => {
    setUser(userDetails);
    setCurrentPage('profile');
  };

  // Logout/reset to welcome page
  const handleLogout = () => {
    setCurrentPage('welcome');
  };

  // Render the active page component
  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage onNavigate={setCurrentPage} />;
      case 'register':
        return <RegisterPage onRegister={handleRegister} />;
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      case 'profile':
        return <ProfilePage user={user} onLogout={handleLogout} />;
      default:
        return <WelcomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="phone-container">
      {renderPage()}
    </div>
  );
}

export default App;
