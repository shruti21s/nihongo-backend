export default function PhrasesPage({ phrases }) {
  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', padding: '80px 2rem 4rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Shippori Mincho', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '0.5rem' }}>
          フレーズ Phrases
        </h1>
        <p style={{ color: 'var(--muted)', marginBottom: '3rem' }}>
          Essential Japanese phrases for real conversations. Learn these first!
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {phrases.map((phrase, i) => (
            <div
              key={i}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '1.5rem',
                border: '1px solid var(--light-muted)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr auto',
                gap: '1rem',
                alignItems: 'center',
                transition: 'box-shadow 0.2s, transform 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div>
                <div style={{
                  fontFamily: 'Noto Serif JP', fontSize: '1.4rem',
                  color: 'var(--ink)', marginBottom: '4px',
                }}>{phrase.japanese}</div>
                <div style={{ color: 'var(--muted)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                  {phrase.romaji}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: 'DM Sans', fontSize: '1rem', color: 'var(--ink)', marginBottom: '4px' }}>
                  {phrase.english}
                </div>
              </div>
              <div style={{
                background: 'var(--rice)',
                padding: '6px 12px', borderRadius: '20px',
                fontSize: '0.75rem', color: 'var(--muted)',
                whiteSpace: 'nowrap',
                fontFamily: 'DM Sans',
              }}>
                {phrase.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
