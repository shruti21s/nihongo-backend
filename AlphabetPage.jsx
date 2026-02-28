import { useState } from 'react';
import FlashCard from '../components/FlashCard.jsx';

export default function AlphabetPage({ type, data }) {
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState('grid'); // 'grid' or 'study'
  const [studyIndex, setStudyIndex] = useState(0);

  const isHiragana = type === 'hiragana';
  const color = isHiragana ? 'var(--vermillion)' : 'var(--accent-blue)';
  const title = isHiragana ? 'ひらがな Hiragana' : 'カタカナ Katakana';
  const desc = isHiragana
    ? 'The foundation of Japanese writing. 46 syllable characters used for native Japanese words.'
    : 'Used mainly for foreign loanwords, scientific terms, and emphasis in Japanese text.';

  const filtered = data.filter(
    d => d.char.includes(search) || d.romaji.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', padding: '80px 2rem 4rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{
            fontFamily: 'Shippori Mincho', fontSize: 'clamp(2rem, 5vw, 3rem)',
            marginBottom: '0.5rem',
          }}>{title}</h1>
          <p style={{ color: 'var(--muted)', maxWidth: '500px', lineHeight: 1.6 }}>{desc}</p>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search characters..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: '10px 16px',
              border: '2px solid var(--light-muted)',
              borderRadius: '24px',
              fontFamily: 'DM Sans', fontSize: '0.9rem',
              outline: 'none',
              background: 'white',
              flex: '1', minWidth: '200px', maxWidth: '300px',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = color}
            onBlur={e => e.target.style.borderColor = 'var(--light-muted)'}
          />

          <div style={{ display: 'flex', gap: '4px', background: 'var(--rice)', borderRadius: '24px', padding: '4px' }}>
            {['grid', 'study'].map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setStudyIndex(0); }}
                style={{
                  background: mode === m ? 'white' : 'none',
                  border: 'none', cursor: 'pointer',
                  padding: '8px 18px', borderRadius: '20px',
                  fontSize: '0.85rem', fontFamily: 'DM Sans',
                  color: mode === m ? 'var(--ink)' : 'var(--muted)',
                  boxShadow: mode === m ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                  transition: 'all 0.2s',
                  textTransform: 'capitalize',
                }}
              >{m} Mode</button>
            ))}
          </div>

          <span style={{ color: 'var(--muted)', fontSize: '0.85rem', marginLeft: 'auto' }}>
            {filtered.length} characters
          </span>
        </div>

        {/* Grid Mode */}
        {mode === 'grid' && (
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '16px',
          }}>
            {filtered.map((item, i) => (
              <FlashCard key={i} {...item} color={color} />
            ))}
            {filtered.length === 0 && (
              <p style={{ color: 'var(--muted)', padding: '2rem' }}>No characters found.</p>
            )}
          </div>
        )}

        {/* Study Mode */}
        {mode === 'study' && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
              Card {studyIndex + 1} of {filtered.length} — Click card to flip
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
              <div style={{ transform: 'scale(1.5)', transformOrigin: 'center' }}>
                <FlashCard key={studyIndex} {...filtered[studyIndex]} color={color} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '3rem' }}>
              <button
                onClick={() => setStudyIndex(Math.max(0, studyIndex - 1))}
                disabled={studyIndex === 0}
                style={{
                  background: studyIndex === 0 ? 'var(--rice)' : 'var(--ink)',
                  color: studyIndex === 0 ? 'var(--muted)' : 'white',
                  border: 'none', cursor: studyIndex === 0 ? 'default' : 'pointer',
                  padding: '12px 28px', borderRadius: '24px',
                  fontFamily: 'DM Sans', fontSize: '0.95rem',
                  transition: 'all 0.2s',
                }}
              >← Previous</button>
              <button
                onClick={() => setStudyIndex(Math.min(filtered.length - 1, studyIndex + 1))}
                disabled={studyIndex === filtered.length - 1}
                style={{
                  background: studyIndex === filtered.length - 1 ? 'var(--rice)' : color,
                  color: studyIndex === filtered.length - 1 ? 'var(--muted)' : 'white',
                  border: 'none', cursor: studyIndex === filtered.length - 1 ? 'default' : 'pointer',
                  padding: '12px 28px', borderRadius: '24px',
                  fontFamily: 'DM Sans', fontSize: '0.95rem',
                  transition: 'all 0.2s',
                }}
              >Next →</button>
            </div>

            {/* Progress Bar */}
            <div style={{
              marginTop: '2rem', background: 'var(--rice)',
              borderRadius: '4px', height: '4px', maxWidth: '400px', margin: '2rem auto 0',
            }}>
              <div style={{
                width: `${((studyIndex + 1) / filtered.length) * 100}%`,
                height: '100%', background: color, borderRadius: '4px',
                transition: 'width 0.3s ease',
              }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
