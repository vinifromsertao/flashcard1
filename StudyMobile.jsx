// Mobile study mode — iOS-style phone frame with card + shortcuts bar

function StudyMobile({ theme = 'light', variant = 'default' }) {
  const showingAnswer = variant === 'reveal';

  return (
    <AppFrame theme={theme} noPad>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingTop: 12 }}>
        {/* Status bar */}
        <div style={{
          padding: '6px 22px 14px', display: 'flex', justifyContent: 'space-between',
          fontSize: 13, fontWeight: 600, color: 'var(--ink-900)',
          fontFamily: 'var(--font-mono)',
        }}>
          <span>9:41</span>
          <span>●●●  ●●●</span>
        </div>

        {/* App top bar */}
        <div style={{ padding: '4px 18px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button style={{
            width: 34, height: 34, borderRadius: 10,
            border: '1px solid var(--ink-200)', background: 'var(--bg-surface)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--ink-700)',
          }}>
            <Icon name="chevron" size={13} style={{ transform: 'rotate(180deg)' }}/>
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10.5, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 }}>Japanese N3</div>
            <div style={{ fontSize: 13, fontWeight: 500, marginTop: 1 }}>4 of 8</div>
          </div>
          <button style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-700)' }}>
            <Icon name="dots" size={16}/>
          </button>
        </div>

        {/* Progress */}
        <div style={{ padding: '0 18px 18px' }}>
          <div style={{ height: 3, background: 'var(--ink-100)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ width: '50%', height: '100%', background: 'var(--accent-strong)' }}/>
          </div>
        </div>

        {/* Card */}
        <div style={{ flex: 1, padding: '6px 18px 12px', display: 'flex' }}>
          <div style={{
            flex: 1, background: 'var(--bg-raised)',
            borderRadius: 20, border: '1px solid var(--ink-100)',
            boxShadow: '0 1px 0 var(--ink-100), 0 20px 40px -20px rgba(40,30,20,0.18)',
            padding: '18px 22px', display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                padding: '3px 9px', borderRadius: 999, fontSize: 10,
                background: 'var(--accent-soft)', color: 'var(--accent-ink)',
                fontWeight: 600, letterSpacing: 0.3, textTransform: 'uppercase',
              }}>noun</span>
              <button style={{ width: 26, height: 26, color: 'var(--ink-500)' }}><Icon name="sound" size={14}/></button>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{
                fontFamily: '"Hiragino Mincho ProN", "Yu Mincho", serif',
                fontSize: showingAnswer ? 54 : 78, fontWeight: 500, lineHeight: 1,
              }}>解釈</div>
              {!showingAnswer && (
                <div style={{ marginTop: 14, fontSize: 12, color: 'var(--ink-500)', fontFamily: 'var(--font-mono)' }}>
                  kai·shaku
                </div>
              )}
            </div>
            {showingAnswer && (
              <div style={{ borderTop: '1px solid var(--ink-100)', paddingTop: 14, textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 26, letterSpacing: -0.3 }}>
                  interpretation
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 4, lineHeight: 1.4 }}>
                  explaining the meaning of something
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action bar */}
        <div style={{ padding: '8px 18px 22px' }}>
          {!showingAnswer ? (
            <button style={{
              width: '100%', padding: '16px', borderRadius: 14,
              background: 'var(--ink-900)', color: 'var(--bg-canvas)',
              fontSize: 15, fontWeight: 500,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              Show answer
            </button>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
              {[
                { l: 'Again', t: '<1m', tone: 'var(--again)' },
                { l: 'Hard', t: '6m', tone: 'var(--hard)' },
                { l: 'Good', t: '1d', tone: 'var(--accent)' },
                { l: 'Easy', t: '4d', tone: 'var(--good)' },
              ].map((b, i) => (
                <button key={i} style={{
                  padding: '12px 0', borderRadius: 12,
                  background: 'var(--bg-raised)',
                  border: '1px solid var(--ink-200)',
                  borderTop: `3px solid ${b.tone}`,
                  fontSize: 13, fontWeight: 600,
                }}>
                  <div>{b.l}</div>
                  <div style={{ fontSize: 10.5, fontWeight: 400, color: 'var(--ink-500)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
                    {b.t}
                  </div>
                </button>
              ))}
            </div>
          )}
          {/* Home indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
            <div style={{ width: 120, height: 4, borderRadius: 2, background: 'var(--ink-700)' }}/>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

window.StudyMobile = StudyMobile;
