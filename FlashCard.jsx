import { useState } from 'react';

export default function FlashCard({ char, romaji, example, color = 'var(--vermillion)' }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      style={{
        width: '140px', height: '160px',
        cursor: 'pointer',
        perspective: '1000px',
        flexShrink: 0,
      }}
    >
      <div style={{
        width: '100%', height: '100%',
        position: 'relative',
        transformStyle: 'preserve-3d',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {/* Front */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden',
          background: 'white',
          border: `2px solid ${color}20`,
          borderRadius: '16px',
          boxShadow: `0 4px 20px ${color}15, 0 2px 8px rgba(0,0,0,0.06)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
        }}>
          <div style={{
            fontSize: '4rem',
            fontFamily: 'Noto Serif JP',
            color: 'var(--ink)',
            lineHeight: 1,
          }}>{char}</div>
          <div style={{
            width: '32px', height: '2px',
            background: color,
            borderRadius: '1px',
          }} />
          <div style={{
            fontSize: '0.7rem',
            color: 'var(--muted)',
            fontFamily: 'DM Sans',
            letterSpacing: '0.05em',
          }}>tap to reveal</div>
        </div>

        {/* Back */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          background: color,
          borderRadius: '16px',
          boxShadow: `0 4px 20px ${color}40`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          padding: '12px',
        }}>
          <div style={{
            fontSize: '2rem',
            fontFamily: 'Shippori Mincho',
            color: 'white',
            fontWeight: 700,
          }}>{romaji}</div>
          <div style={{
            fontSize: '0.65rem',
            color: 'rgba(255,255,255,0.85)',
            textAlign: 'center',
            lineHeight: 1.4,
          }}>{example}</div>
        </div>
      </div>
    </div>
  );
}
