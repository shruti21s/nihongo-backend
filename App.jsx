import { useState } from 'react';
import { AuthProvider, useAuth } from './components/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './Navbar';
import HomePage from './HomePage';
import AlphabetPage from './AlphabetPage';
import VocabularyPage from './VocabularyPage';
import PhrasesPage from './PhrasesPage';
import QuizPage from './QuizPage';
import { hiragana, katakana, vocabulary, phrases, quizQuestions } from './japanese';

function AppContent() {
  const [activePage, setActivePage] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const { user, logout, isAuthenticated } = useAuth();

  const openLogin = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const openRegister = () => {
    setAuthMode('register');
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
  };

  const switchToRegister = () => {
    setAuthMode('register');
  };

  const switchToLogin = () => {
    setAuthMode('login');
  };

  const handleLogout = () => {
    logout();
    setActivePage('home');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home': 
        return <HomePage setActivePage={setActivePage} />;
      case 'hiragana': 
        return <AlphabetPage type="hiragana" data={hiragana} />;
      case 'katakana': 
        return <AlphabetPage type="katakana" data={katakana} />;
      case 'vocabulary': 
        return <VocabularyPage vocabulary={vocabulary} />;
      case 'phrases': 
        return <PhrasesPage phrases={phrases} />;
      case 'quiz': 
        return (
          <ProtectedRoute>
            <QuizPage questions={quizQuestions} />
          </ProtectedRoute>
        );
      case 'profile':
        return (
          <ProtectedRoute>
            <div className="page">
              <div className="page-header">
                <h2>My Profile</h2>
                <p>Welcome back, {user?.username || 'Student'}!</p>
              </div>
              <div style={styles.profileCard}>
                <div style={styles.profileInfo}>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Member since:</strong> New</p>
                </div>
              </div>
            </div>
          </ProtectedRoute>
        );
      default: 
        return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div>
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage}
        isAuthenticated={isAuthenticated}
        user={user}
        onLogin={openLogin}
        onRegister={openRegister}
        onLogout={handleLogout}
      />
      {renderPage()}
      
      {showAuthModal && (
        authMode === 'login' ? (
          <Login 
            onSwitchToRegister={switchToRegister} 
            onClose={closeAuthModal}
          />
        ) : (
          <Register 
            onSwitchToLogin={switchToLogin} 
            onClose={closeAuthModal}
          />
        )
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

const styles = {
  profileCard: {
    background: '#f5f0e8',
    padding: '2rem',
    borderRadius: '8px',
    maxWidth: '500px',
    margin: '0 auto',
  },
  profileInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    color: '#1a1208',
  },
};
