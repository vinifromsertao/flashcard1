// Study mode — focused card flipping with keyboard shortcuts

function StudyMode({ theme = 'light', variant = 'default' }) {
  // variant: 'default' | 'reveal' (showing answer)
  const showingAnswer = variant === 'reveal';

  return (
    <AppFrame theme={theme}>
      <div style={{
        display: 'flex', flexDirection: 'column', height: '100%',
        position: 'relative',
      }}>
        {/* Top bar */}
        <div style={{
          padding: '18px 28px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: '1px solid var(--ink-100)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button style={{
              width: 30, height: 30, borderRadius: 'var(--r-sm)',
              border: '1px solid var(--ink-200)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--ink-700)', background: 'var(--bg-surface)',
            }}>
              <Icon name="chevron" size={13} style={{ transform: 'rotate(180deg)' }}/>
            </button>
            <div>
              <div style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 0.4, color: 'var(--ink-500)', fontWeight: 600 }}>
                Japanese — N3
              </div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink-900)' }}>
                Reviewing due cards
              </div>
            </div>
          </div>

          {/* Progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--ink-500)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--again)' }}/> 2 again
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--accent)' }}/> 5 good
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--good)' }}/> 1 easy
              </div>
            </div>
            <div style={{ width: 220, display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ flex: 1, height: 4, background: 'var(--ink-100)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: '50%', height: '100%', background: 'var(--accent-strong)' }}/>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-700)' }}>4/8</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--ink-500)' }}>
              <Icon name="clock" size={12} />
              02:18
            </div>
          </div>
        </div>

        {/* Card stage */}
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 40, position: 'relative',
        }}>
          {/* Card shadows (stacked behind) */}
          <div style={{ position: 'relative', width: 620, maxWidth: '100%' }}>
            <div style={{
              position: 'absolute', inset: 0, transform: 'translate(6px, 10px) rotate(-1deg)',
              background: 'var(--bg-surface)', borderRadius: 'var(--r-xl)',
              border: '1px solid var(--ink-100)', opacity: 0.7,
            }}/>
            <div style={{
              position: 'absolute', inset: 0, transform: 'translate(3px, 5px) rotate(0.5deg)',
              background: 'var(--bg-surface)', borderRadius: 'var(--r-xl)',
              border: '1px solid var(--ink-100)', opacity: 0.85,
            }}/>

            {/* Active card */}
            <div style={{
              position: 'relative',
              background: 'var(--bg-raised)',
              borderRadius: 'var(--r-xl)',
              border: '1px solid var(--ink-100)',
              boxShadow: '0 1px 0 var(--ink-100), 0 30px 60px -30px rgba(40,30,20,0.18)',
              minHeight: 360,
              padding: '28px 36px 32px',
              display: 'flex', flexDirection: 'column',
            }}>
              {/* meta row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{
                    padding: '3px 9px', borderRadius: 999, fontSize: 11,
                    background: 'var(--accent-soft)', color: 'var(--accent-ink)',
                    fontWeight: 600, letterSpacing: 0.3, textTransform: 'uppercase',
                  }}>noun</span>
                  <span style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>card 05 · last seen 3 days ago</span>
                </div>
                <button style={{
                  width: 28, height: 28, borderRadius: 7,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--ink-500)',
                }}><Icon name="sound" size={15}/></button>
              </div>

              {/* Front */}
              <div style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                paddingTop: 20, paddingBottom: showingAnswer ? 12 : 28,
              }}>
                <div style={{
                  fontFamily: '"Hiragino Mincho ProN", "Yu Mincho", "Songti SC", serif',
                  fontSize: showingAnswer ? 72 : 108,
                  fontWeight: 500, lineHeight: 1,
                  letterSpacing: -2,
                  color: 'var(--ink-900)',
                  transition: 'font-size .3s',
                }}>解釈</div>
                {!showingAnswer && (
                  <div style={{
                    marginTop: 26, fontSize: 13, color: 'var(--ink-500)',
                    fontFamily: 'var(--font-mono)', letterSpacing: 0.2,
                  }}>— kai·shaku —</div>
                )}
              </div>

              {/* Back reveal */}
              {showingAnswer && (
                <div style={{
                  borderTop: '1px solid var(--ink-100)',
                  paddingTop: 20, marginTop: 4,
                  textAlign: 'center',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontStyle: 'italic',
                    fontSize: 36, lineHeight: 1.1, letterSpacing: -0.6,
                    color: 'var(--ink-900)', fontWeight: 400,
                  }}>interpretation</div>
                  <div style={{ fontSize: 14, color: 'var(--ink-500)', marginTop: 6, lineHeight: 1.5 }}>
                    the action of explaining the meaning of something
                  </div>
                  <div style={{
                    marginTop: 18, padding: '10px 14px', borderRadius: 'var(--r-sm)',
                    background: 'var(--accent-soft)', color: 'var(--accent-ink)',
                    fontSize: 14, fontStyle: 'italic',
                    display: 'inline-block', fontFamily: '"Hiragino Mincho ProN", serif',
                  }}>
                    彼の<span style={{ fontWeight: 700 }}>解釈</span>は独創的だ。
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action bar */}
        <div style={{
          padding: '16px 28px 22px',
          borderTop: '1px solid var(--ink-100)',
          background: 'var(--bg-sunken)',
        }}>
          {!showingAnswer ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 18, fontSize: 12, color: 'var(--ink-500)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Kbd>E</Kbd> edit</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Kbd>S</Kbd> suspend</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Kbd>F</Kbd> flag</div>
              </div>
              <button style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '12px 28px', borderRadius: 'var(--r-md)',
                background: 'var(--ink-900)', color: 'var(--bg-canvas)',
                fontSize: 14, fontWeight: 500,
              }}>
                Show answer <Kbd style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.9)' }}>Space</Kbd>
              </button>
              <div style={{ fontSize: 12, color: 'var(--ink-500)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Kbd>?</Kbd> shortcuts
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
              {[
                { label: 'Again', next: '<1 min', key: '1', tone: 'var(--again)' },
                { label: 'Hard', next: '6 min', key: '2', tone: 'var(--hard)' },
                { label: 'Good', next: '1 day', key: '3', tone: 'var(--accent)' },
                { label: 'Easy', next: '4 days', key: '4', tone: 'var(--good)' },
              ].map((b, i) => (
                <button key={i} style={{
                  background: 'var(--bg-raised)',
                  border: '1px solid var(--ink-200)',
                  borderRadius: 'var(--r-md)',
                  padding: '14px 16px',
                  textAlign: 'left', position: 'relative',
                  boxShadow: i === 2 ? `inset 0 0 0 1.5px ${b.tone}` : 'none',
                }}>
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                    background: b.tone,
                    borderRadius: 'var(--r-md) var(--r-md) 0 0',
                  }}/>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{b.label}</span>
                    <Kbd>{b.key}</Kbd>
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>
                    next in {b.next}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppFrame>
  );
}

window.StudyMode = StudyMode;
