import { useState } from 'react';

const categoryColors = {
  Animals: '#c0392b',
  Nature: '#5a7a2c',
  Verbs: '#2c5f7a',
  Colors: '#7a2c5a',
  Numbers: '#c9963a',
};

export default function VocabularyPage({ vocabulary }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [flipped, setFlipped] = useState({});

  const categories = ['All', ...new Set(vocabulary.map(v => v.category))];
  const filtered = activeCategory === 'All' ? vocabulary : vocabulary.filter(v => v.category === activeCategory);

  const toggleFlip = (i) => setFlipped(prev => ({ ...prev, [i]: !prev[i] }));

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', padding: '80px 2rem 4rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Shippori Mincho', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '0.5rem' }}>
          語彙 Vocabulary
        </h1>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          Essential Japanese words organized by category. Click a card to see the English meaning.
        </p>

        {/* Category Filter */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setFlipped({}); }}
              style={{
                background: activeCategory === cat
                  ? (cat === 'All' ? 'var(--ink)' : categoryColors[cat])
                  : 'white',
                color: activeCategory === cat ? 'white' : 'var(--muted)',
                border: `2px solid ${activeCategory === cat ? 'transparent' : 'var(--light-muted)'}`,
                cursor: 'pointer',
                padding: '8px 18px', borderRadius: '20px',
                fontFamily: 'DM Sans', fontSize: '0.85rem',
                transition: 'all 0.2s',
              }}
            >{cat}</button>
          ))}
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '16px',
        }}>
          {filtered.map((word, i) => {
            const color = categoryColors[word.category] || 'var(--ink)';
            const isFlipped = flipped[i];

            return (
              <div
                key={i}
                onClick={() => toggleFlip(i)}
                style={{
                  height: '180px', cursor: 'pointer',
                  perspective: '1000px',
                }}
              >
                <div style={{
                  width: '100%', height: '100%',
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                  transition: 'transform 0.5s cubic-bezier(0.4,0,0.2,1)',
                }}>
                  {/* Front */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    backfaceVisibility: 'hidden',
                    background: 'white',
                    border: `2px solid ${color}20`,
                    borderRadius: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    gap: '8px', padding: '1rem',
                  }}>
                    <div style={{
                      fontSize: '2.2rem', fontFamily: 'Noto Serif JP',
                      color: color,
                    }}>{word.japanese}</div>
                    <div style={{ fontSize: '1rem', color: 'var(--ink)', fontFamily: 'Noto Serif JP' }}>
                      {word.hiragana}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{word.romaji}</div>
                    <div style={{
                      marginTop: '4px', fontSize: '0.65rem',
                      background: `${color}15`, color: color,
                      padding: '2px 10px', borderRadius: '10px',
                    }}>{word.category}</div>
                  </div>

                  {/* Back */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    background: color,
                    borderRadius: '16px',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    gap: '8px',
                  }}>
                    <div style={{ fontSize: '1.8rem' }}>
                      {word.category === 'Animals' ? '🐾' : word.category === 'Nature' ? '🌿' :
                       word.category === 'Verbs' ? '⚡' : word.category === 'Colors' ? '🎨' : '🔢'}
                    </div>
                    <div style={{
                      fontFamily: 'Shippori Mincho', fontSize: '1.3rem',
                      color: 'white', fontWeight: 700, textAlign: 'center', padding: '0 1rem',
                    }}>{word.english}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
