import { useState } from 'react';

export default function Navbar({ activePage, setActivePage, isAuthenticated, user, onLogin, onRegister, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', jp: 'ホーム' },
    { id: 'hiragana', label: 'Hiragana', jp: 'ひらがな' },
    { id: 'katakana', label: 'Katakana', jp: 'カタカナ' },
    { id: 'vocabulary', label: 'Vocabulary', jp: '語彙' },
    { id: 'phrases', label: 'Phrases', jp: 'フレーズ' },
    { id: 'quiz', label: 'Quiz', jp: 'クイズ' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(250,247,242,0.92)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--light-muted)',
      padding: '0 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: '64px',
    }}>
      {/* Logo */}
      <button
        onClick={() => setActivePage('home')}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '12px',
        }}
      >
        <div style={{
          width: 36, height: 36, background: 'var(--vermillion)',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontFamily: 'Noto Serif JP', fontSize: '1rem', fontWeight: 700,
        }}>日</div>
        <span style={{ fontFamily: 'Shippori Mincho', fontWeight: 800, fontSize: '1.1rem', color: 'var(--ink)' }}>
          Nihongo
        </span>
      </button>

      {/* Desktop Nav */}
      <div style={{ display: 'flex', gap: '4px' }} className="desktop-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            style={{
              background: activePage === item.id ? 'var(--ink)' : 'none',
              color: activePage === item.id ? 'var(--paper)' : 'var(--muted)',
              border: 'none', cursor: 'pointer',
              padding: '6px 14px', borderRadius: '20px',
              fontFamily: 'DM Sans', fontSize: '0.85rem', fontWeight: 500,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              if (activePage !== item.id) e.target.style.color = 'var(--ink)';
            }}
            onMouseLeave={e => {
              if (activePage !== item.id) e.target.style.color = 'var(--muted)';
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Auth Buttons */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }} className="auth-buttons">
        {isAuthenticated ? (
          <>
            <button
              onClick={() => setActivePage('profile')}
              style={{
                background: activePage === 'profile' ? 'var(--vermillion)' : 'none',
                color: activePage === 'profile' ? 'white' : 'var(--ink)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                padding: '6px 14px', borderRadius: '20px',
                fontFamily: 'DM Sans', fontSize: '0.85rem', fontWeight: 500,
              }}
            >
              {user?.username || 'Profile'}
            </button>
            <button
              onClick={onLogout}
              style={{
                background: 'none',
                color: 'var(--muted)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                padding: '6px 14px', borderRadius: '20px',
                fontFamily: 'DM Sans', fontSize: '0.85rem', fontWeight: 500,
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onLogin}
              style={{
                background: 'none',
                color: 'var(--ink)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                padding: '6px 14px', borderRadius: '20px',
                fontFamily: 'DM Sans', fontSize: '0.85rem', fontWeight: 500,
              }}
            >
              Sign In
            </button>
            <button
              onClick={onRegister}
              style={{
                background: 'var(--vermillion)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                padding: '6px 14px', borderRadius: '20px',
                fontFamily: 'DM Sans', fontSize: '0.85rem', fontWeight: 500,
              }}
            >
              Register
            </button>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none', background: 'none', border: 'none',
          cursor: 'pointer', fontSize: '1.5rem', color: 'var(--ink)',
        }}
        className="mobile-menu-btn"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '64px', left: 0, right: 0,
          background: 'var(--paper)',
          borderBottom: '1px solid var(--light-muted)',
          padding: '1rem',
          display: 'flex', flexDirection: 'column', gap: '8px',
        }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActivePage(item.id); setMenuOpen(false); }}
              style={{
                background: activePage === item.id ? 'var(--ink)' : 'var(--rice)',
                color: activePage === item.id ? 'var(--paper)' : 'var(--ink)',
                border: 'none', cursor: 'pointer',
                padding: '10px 16px', borderRadius: '8px',
                textAlign: 'left', fontFamily: 'DM Sans', fontSize: '0.95rem',
              }}
            >
              {item.label} <span style={{ opacity: 0.5, fontSize: '0.8rem' }}>{item.jp}</span>
            </button>
          ))}
          
          {/* Mobile Auth Buttons */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => { setActivePage('profile'); setMenuOpen(false); }}
                  style={{
                    width: '100%',
                    background: activePage === 'profile' ? 'var(--ink)' : 'var(--rice)',
                    color: activePage === 'profile' ? 'var(--paper)' : 'var(--ink)',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '10px 16px', borderRadius: '8px',
                    textAlign: 'left', fontFamily: 'DM Sans', fontSize: '0.95rem',
                  }}
                >
                  Profile
                </button>
                <button
                  onClick={() => { onLogout(); setMenuOpen(false); }}
                  style={{
                    width: '100%',
                    background: 'var(--rice)',
                    color: 'var(--ink)',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '10px 16px', borderRadius: '8px',
                    textAlign: 'left', fontFamily: 'DM Sans', fontSize: '0.95rem',
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => { onLogin(); setMenuOpen(false); }}
                  style={{
                    width: '100%',
                    background: 'var(--rice)',
                    color: 'var(--ink)',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '10px 16px', borderRadius: '8px',
                    textAlign: 'left', fontFamily: 'DM Sans', fontSize: '0.95rem',
                  }}
                >
                  Sign In
                </button>
                <button
                  onClick={() => { onRegister(); setMenuOpen(false); }}
                  style={{
                    width: '100%',
                    background: 'var(--vermillion)',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '10px 16px', borderRadius: '8px',
                    textAlign: 'left', fontFamily: 'DM Sans', fontSize: '0.95rem',
                  }}
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .auth-buttons { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
