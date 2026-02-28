import { useState } from 'react';

export default function QuizPage({ questions }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [answered, setAnswered] = useState(false);

  const q = questions[current];
  const total = questions.length;

  const handleAnswer = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    if (option === q.answer) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= total) {
      setDone(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setAnswered(false);
  };

  const typeColors = {
    hiragana: 'var(--vermillion)',
    katakana: 'var(--accent-blue)',
    vocab: 'var(--gold)',
    phrase: '#5a7a2c',
  };

  if (done) {
    const pct = Math.round((score / total) * 100);
    const msg = pct >= 80 ? '素晴らしい！ Excellent!' : pct >= 60 ? 'よくできました！ Good job!' : 'がんばって！ Keep trying!';
    const emoji = pct >= 80 ? '🌟' : pct >= 60 ? '👏' : '💪';

    return (
      <div style={{
        paddingTop: '80px', minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '80px 2rem',
      }}>
        <div style={{
          textAlign: 'center', maxWidth: '480px',
          background: 'white', borderRadius: '24px',
          padding: '3rem', boxShadow: '0 8px 40px rgba(0,0,0,0.1)',
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{emoji}</div>
          <h2 style={{ fontFamily: 'Shippori Mincho', fontSize: '2rem', marginBottom: '0.5rem' }}>
            Quiz Complete!
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>{msg}</p>
          
          <div style={{
            background: 'var(--rice)', borderRadius: '16px',
            padding: '2rem', marginBottom: '2rem',
          }}>
            <div style={{ fontSize: '4rem', fontFamily: 'Shippori Mincho', color: 'var(--vermillion)', fontWeight: 800 }}>
              {pct}%
            </div>
            <div style={{ color: 'var(--muted)' }}>
              {score} out of {total} correct
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ background: 'var(--light-muted)', borderRadius: '4px', height: '8px', marginBottom: '2rem' }}>
            <div style={{
              width: `${pct}%`, height: '100%',
              background: pct >= 80 ? '#5a7a2c' : pct >= 60 ? 'var(--gold)' : 'var(--vermillion)',
              borderRadius: '4px', transition: 'width 1s ease',
            }} />
          </div>

          <button
            onClick={handleRestart}
            style={{
              background: 'var(--ink)', color: 'white',
              border: 'none', cursor: 'pointer',
              padding: '14px 36px', borderRadius: '24px',
              fontSize: '1rem', fontFamily: 'DM Sans',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          >
            Try Again →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      paddingTop: '80px', minHeight: '100vh',
      padding: '80px 2rem 4rem',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <div style={{ maxWidth: '600px', width: '100%' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'Shippori Mincho', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '0.5rem' }}>
            クイズ Quiz
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
              Question {current + 1} of {total}
            </span>
            <div style={{ flex: 1, background: 'var(--rice)', borderRadius: '4px', height: '4px' }}>
              <div style={{
                width: `${((current + 1) / total) * 100}%`,
                height: '100%', background: 'var(--vermillion)',
                borderRadius: '4px', transition: 'width 0.3s ease',
              }} />
            </div>
            <span style={{ color: 'var(--vermillion)', fontSize: '0.9rem', fontWeight: 600 }}>
              {score} pts
            </span>
          </div>
        </div>

        {/* Question card */}
        <div style={{
          background: 'white', borderRadius: '24px',
          padding: '2.5rem', boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          marginBottom: '1.5rem',
        }}>
          {/* Type badge */}
          <div style={{
            display: 'inline-block',
            background: `${typeColors[q.type]}15`,
            color: typeColors[q.type],
            padding: '4px 14px', borderRadius: '20px',
            fontSize: '0.75rem', fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.05em',
            marginBottom: '1.5rem',
          }}>{q.type}</div>

          <h2 style={{
            fontFamily: 'Shippori Mincho', fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
            marginBottom: '2rem', lineHeight: 1.4,
          }}>{q.question}</h2>

          {/* Options */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {q.options.map((opt, i) => {
              const isCorrect = opt === q.answer;
              const isSelected = opt === selected;
              let bg = 'var(--rice)';
              let color = 'var(--ink)';
              let border = '2px solid transparent';

              if (answered) {
                if (isCorrect) { bg = '#5a7a2c'; color = 'white'; }
                else if (isSelected && !isCorrect) { bg = 'var(--vermillion)'; color = 'white'; }
              } else if (isSelected) {
                border = `2px solid ${typeColors[q.type]}`;
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt)}
                  style={{
                    background: bg, color,
                    border, cursor: answered ? 'default' : 'pointer',
                    padding: '14px 16px', borderRadius: '12px',
                    fontFamily: 'DM Sans', fontSize: '1rem',
                    transition: 'all 0.2s',
                    textAlign: 'left',
                  }}
                  onMouseEnter={e => { if (!answered) e.currentTarget.style.background = 'var(--light-muted)'; }}
                  onMouseLeave={e => { if (!answered) e.currentTarget.style.background = 'var(--rice)'; }}
                >
                  <span style={{ marginRight: '8px', opacity: 0.5 }}>
                    {['A', 'B', 'C', 'D'][i]}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback & Next */}
        {answered && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: selected === q.answer ? '#f0f7ec' : '#fdf0ef',
            borderRadius: '16px', padding: '1.25rem 1.5rem',
            border: `1px solid ${selected === q.answer ? '#b8d9a8' : '#f5b8b4'}`,
          }}>
            <div>
              <div style={{
                fontWeight: 600, color: selected === q.answer ? '#3a6b1e' : '#a02020',
                marginBottom: '2px',
              }}>
                {selected === q.answer ? '✓ Correct!' : '✗ Not quite!'}
              </div>
              {selected !== q.answer && (
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                  Answer: <strong>{q.answer}</strong>
                </div>
              )}
            </div>
            <button
              onClick={handleNext}
              style={{
                background: 'var(--ink)', color: 'white',
                border: 'none', cursor: 'pointer',
                padding: '10px 24px', borderRadius: '20px',
                fontFamily: 'DM Sans', fontSize: '0.9rem',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.target.style.transform = 'scale(1)'}
            >
              {current + 1 >= total ? 'See Results' : 'Next →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
