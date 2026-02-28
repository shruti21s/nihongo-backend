export default function HomePage({ setActivePage }) {
  const features = [
    { icon: 'あ', title: 'Hiragana', desc: 'Learn the 46 core Japanese syllables', page: 'hiragana', color: '#c0392b' },
    { icon: 'ア', title: 'Katakana', desc: 'Master foreign loanword script', page: 'katakana', color: '#2c5f7a' },
    { icon: '語', title: 'Vocabulary', desc: 'Essential words across categories', page: 'vocabulary', color: '#c9963a' },
    { icon: '話', title: 'Phrases', desc: 'Real conversational Japanese', page: 'phrases', color: '#5a7a2c' },
    { icon: '？', title: 'Quiz', desc: 'Test your knowledge and grow', page: 'quiz', color: '#7a2c5a' },
  ];

  const facts = [
    { emoji: '🗾', text: '125 million speakers worldwide' },
    { emoji: '📝', text: '3 writing systems: Hiragana, Katakana, Kanji' },
    { emoji: '🎌', text: 'Japan is called 日本 (Nihon) meaning "origin of the sun"' },
    { emoji: '⛩️', text: 'Over 80,000 shrines and temples in Japan' },
  ];

  return (
    <div style={{ paddingTop: '64px' }}>
      {/* Hero */}
      <section style={{
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        padding: '4rem 2rem',
      }}>
        {/* Background Characters */}
        <div style={{
          position: 'absolute', inset: 0, overflow: 'hidden',
          pointerEvents: 'none', userSelect: 'none',
        }}>
          {['日', '本', '語', 'を', '学', 'ぼ', 'う', '！', 'あ', 'い', 'う', 'え'].map((ch, i) => (
            <div key={i} style={{
              position: 'absolute',
              fontFamily: 'Noto Serif JP',
              fontSize: `${Math.random() * 3 + 2}rem`,
              color: 'var(--light-muted)',
              opacity: 0.4,
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 90}%`,
              animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}>{ch}</div>
          ))}
        </div>

        {/* Decorative circle */}
        <div style={{
          width: 300, height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(192,57,43,0.08) 0%, transparent 70%)',
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="fade-up fade-up-1" style={{
            display: 'inline-block',
            background: 'var(--vermillion)',
            color: 'white',
            padding: '4px 16px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 500,
            letterSpacing: '0.1em',
            marginBottom: '1.5rem',
            fontFamily: 'DM Sans',
          }}>
            🌸 Begin your journey
          </div>

          <h1 className="fade-up fade-up-2" style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontFamily: 'Shippori Mincho',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '0.5rem',
          }}>
            日本語
          </h1>

          <h2 className="fade-up fade-up-2" style={{
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontFamily: 'Shippori Mincho',
            fontWeight: 400,
            color: 'var(--muted)',
            marginBottom: '1.5rem',
          }}>
            Learn Japanese
          </h2>

          <p className="fade-up fade-up-3" style={{
            maxWidth: '500px',
            margin: '0 auto 2.5rem',
            color: 'var(--muted)',
            fontSize: '1.05rem',
            lineHeight: 1.7,
          }}>
            Start from the very basics — Hiragana, Katakana, essential vocabulary and phrases. 
            A beautifully simple guide to one of the world's most fascinating languages.
          </p>

          <div className="fade-up fade-up-4" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActivePage('hiragana')}
              style={{
                background: 'var(--ink)', color: 'var(--paper)',
                border: 'none', cursor: 'pointer',
                padding: '14px 32px', borderRadius: '30px',
                fontSize: '1rem', fontFamily: 'DM Sans', fontWeight: 500,
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 4px 16px rgba(26,20,16,0.2)',
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 24px rgba(26,20,16,0.25)'; }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 16px rgba(26,20,16,0.2)'; }}
            >
              Start Learning →
            </button>
            <button
              onClick={() => setActivePage('quiz')}
              style={{
                background: 'transparent', color: 'var(--ink)',
                border: '2px solid var(--light-muted)', cursor: 'pointer',
                padding: '14px 32px', borderRadius: '30px',
                fontSize: '1rem', fontFamily: 'DM Sans', fontWeight: 500,
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.target.style.borderColor = 'var(--ink)'}
              onMouseLeave={e => e.target.style.borderColor = 'var(--light-muted)'}
            >
              Take a Quiz
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '4rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
        <h3 style={{
          fontFamily: 'Shippori Mincho', fontSize: '2rem',
          textAlign: 'center', marginBottom: '0.5rem',
        }}>What you'll learn</h3>
        <p style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: '3rem' }}>
          Everything organized, step by step.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '16px',
        }}>
          {features.map(f => (
            <button
              key={f.page}
              onClick={() => setActivePage(f.page)}
              style={{
                background: 'white',
                border: `1px solid ${f.color}20`,
                borderRadius: '16px',
                padding: '1.5rem 1rem',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${f.color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'; }}
            >
              <div style={{
                fontSize: '2.5rem', fontFamily: 'Noto Serif JP',
                color: f.color, marginBottom: '0.75rem',
              }}>{f.icon}</div>
              <div style={{ fontFamily: 'Shippori Mincho', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>{f.title}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.8rem', lineHeight: 1.4 }}>{f.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Fun Facts */}
      <section style={{
        background: 'var(--ink)', color: 'white',
        padding: '4rem 2rem',
        marginTop: '2rem',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h3 style={{ fontFamily: 'Shippori Mincho', fontSize: '1.8rem', marginBottom: '2rem', textAlign: 'center' }}>
            Did you know? 🎌
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
            {facts.map((f, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '1.25rem',
                display: 'flex', gap: '12px', alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '1.5rem' }}>{f.emoji}</span>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', lineHeight: 1.5 }}>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
