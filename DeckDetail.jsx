// Deck detail + card editor — shows cards in a deck with edit panel on the right

function DeckDetail({ theme = 'light' }) {
  const cards = [
    { front: '曖昧', back: 'vague, ambiguous', tag: 'adjective', diff: 'hard', due: 'today' },
    { front: '依頼', back: 'request, commission', tag: 'noun', diff: 'good', due: '2d' },
    { front: '影響', back: 'influence, effect', tag: 'noun', diff: 'easy', due: '5d' },
    { front: '応募', back: 'application, entry', tag: 'noun', diff: 'good', due: '3d' },
    { front: '解釈', back: 'interpretation', tag: 'noun', diff: 'hard', due: 'today' },
    { front: '概念', back: 'concept, notion', tag: 'noun', diff: 'new', due: 'new' },
    { front: '観察', back: 'observation', tag: 'noun', diff: 'good', due: '4d' },
    { front: '含む', back: 'to contain, include', tag: 'verb', diff: 'easy', due: '8d' },
  ];

  const diffColor = { easy: 'var(--good)', good: 'var(--accent)', hard: 'var(--hard)', new: 'var(--ink-300)' };

  return (
    <AppFrame theme={theme}>
      <div style={{ display: 'flex', height: '100%' }}>
        <Sidebar active="library" compact />
        <main style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Main column */}
          <div style={{ flex: 1, overflow: 'auto', padding: '30px 36px 40px', minWidth: 0 }}>
            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--ink-500)', marginBottom: 22 }}>
              <span>Library</span>
              <Icon name="chevron" size={11}/>
              <span>Languages</span>
              <Icon name="chevron" size={11}/>
              <span style={{ color: 'var(--ink-900)', fontWeight: 500 }}>Japanese — N3</span>
            </div>

            {/* Header */}
            <div style={{
              background: 'oklch(0.93 0.028 160)', borderRadius: 'var(--r-lg)',
              padding: '26px 28px', marginBottom: 24,
              display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24,
              color: 'oklch(0.28 0.05 160)',
            }}>
              <div>
                <div style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600, opacity: 0.8, marginBottom: 8 }}>
                  Languages · 400 cards · 8 due today
                </div>
                <h1 style={{
                  fontFamily: 'var(--font-display)', fontStyle: 'italic',
                  fontSize: 40, lineHeight: 1, margin: 0, letterSpacing: -0.8, fontWeight: 400,
                }}>Japanese — N3 vocabulary</h1>
                <div style={{ marginTop: 12, fontSize: 13.5, opacity: 0.82, maxWidth: 480, lineHeight: 1.5 }}>
                  Intermediate-level vocabulary drawn from the JLPT N3 kanji list. Mix of nouns, verbs, and expressions.
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ padding: '9px 12px', borderRadius: 'var(--r-sm)', background: 'rgba(255,255,255,0.4)', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icon name="shuffle" size={13}/> Shuffle
                </button>
                <button style={{
                  padding: '10px 18px', borderRadius: 'var(--r-sm)',
                  background: 'oklch(0.28 0.05 160)', color: 'oklch(0.95 0.03 160)',
                  fontSize: 13.5, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <Icon name="play" size={11}/> Study 8 due
                </button>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
              {[
                { l: 'New', v: 32, dot: 'var(--ink-300)' },
                { l: 'Learning', v: 46, dot: 'var(--hard)' },
                { l: 'Reviewing', v: 248, dot: 'var(--accent)' },
                { l: 'Mastered', v: 74, dot: 'var(--good)' },
              ].map((s, i) => (
                <div key={i} style={{
                  padding: '12px 14px', background: 'var(--bg-surface)',
                  borderRadius: 'var(--r-md)', border: '1px solid var(--ink-100)',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: s.dot }}/>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--ink-500)', letterSpacing: 0.3, textTransform: 'uppercase', fontWeight: 500 }}>{s.l}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, lineHeight: 1 }}>{s.v}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cards list */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-700)' }}>Cards</div>
              <div style={{ display: 'flex', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 'var(--r-sm)', background: 'var(--bg-surface)', border: '1px solid var(--ink-200)', fontSize: 12.5, color: 'var(--ink-500)' }}>
                  <Icon name="search" size={12}/>
                  <span>Filter</span>
                </div>
                <button style={{ padding: '6px 10px', borderRadius: 'var(--r-sm)', background: 'var(--bg-surface)', border: '1px solid var(--ink-200)', fontSize: 12.5, color: 'var(--ink-700)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icon name="plus" size={12}/> Add card
                </button>
              </div>
            </div>

            <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--r-md)', border: '1px solid var(--ink-100)', overflow: 'hidden' }}>
              {cards.map((c, i) => (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '28px 1.3fr 2fr 90px 80px 24px',
                  alignItems: 'center', gap: 14, padding: '13px 16px',
                  borderBottom: i < cards.length - 1 ? '1px solid var(--ink-100)' : 'none',
                  background: i === 4 ? 'var(--accent-soft)' : 'transparent',
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div style={{
                    fontFamily: i < 6 ? '"Hiragino Mincho ProN", "Yu Mincho", serif' : 'var(--font-display)',
                    fontSize: 18, fontWeight: 500, color: 'var(--ink-900)',
                  }}>{c.front}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-700)' }}>{c.back}</div>
                  <div style={{
                    fontSize: 11, color: 'var(--ink-500)',
                    padding: '2px 8px', borderRadius: 999,
                    background: 'var(--bg-canvas)', border: '1px solid var(--ink-200)',
                    display: 'inline-block', width: 'fit-content', fontWeight: 500,
                  }}>{c.tag}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink-500)' }}>
                    <div style={{ width: 6, height: 6, borderRadius: 3, background: diffColor[c.diff] }}/>
                    <span>{c.due}</span>
                  </div>
                  <button style={{ color: 'var(--ink-500)' }}><Icon name="dots" size={14}/></button>
                </div>
              ))}
            </div>
          </div>

          {/* Edit panel */}
          <aside style={{
            width: 380, borderLeft: '1px solid var(--ink-100)',
            background: 'var(--bg-sunken)', overflow: 'auto', flexShrink: 0,
          }}>
            <div style={{ padding: '24px 24px 16px', borderBottom: '1px solid var(--ink-100)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <div style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600, color: 'var(--ink-500)' }}>
                  Card 05 / 400
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button style={{ width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-500)' }}><Icon name="duplicate" size={14}/></button>
                  <button style={{ width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-500)' }}><Icon name="trash" size={14}/></button>
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, lineHeight: 1.1 }}>Edit card</div>
            </div>

            <div style={{ padding: 24 }}>
              {/* Formatting toolbar */}
              <div style={{
                display: 'flex', gap: 2, padding: 4,
                background: 'var(--bg-raised)', border: '1px solid var(--ink-200)',
                borderRadius: 'var(--r-sm)', marginBottom: 14, width: 'fit-content',
              }}>
                {['bold', 'italic', 'list', 'image', 'sound'].map((n, i) => (
                  <button key={n} style={{
                    width: 28, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: 4, color: 'var(--ink-700)',
                    background: i === 3 ? 'var(--bg-sunken)' : 'transparent',
                  }}>
                    <Icon name={n} size={13} />
                  </button>
                ))}
              </div>

              {/* Front */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--ink-500)', fontWeight: 600, marginBottom: 8 }}>Front</div>
                <div style={{
                  background: 'var(--bg-raised)', borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--ink-200)', padding: '18px 16px',
                  minHeight: 72, fontSize: 28, fontWeight: 500,
                  fontFamily: '"Hiragino Mincho ProN", "Yu Mincho", serif',
                }}>解釈<span style={{ display: 'inline-block', width: 1.5, height: 26, background: 'var(--accent-strong)', marginLeft: 3, verticalAlign: 'middle' }}/></div>
              </div>

              {/* Back */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--ink-500)', fontWeight: 600, marginBottom: 8 }}>Back</div>
                <div style={{
                  background: 'var(--bg-raised)', borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--ink-200)', padding: '14px 16px',
                  minHeight: 90, fontSize: 14, lineHeight: 1.5, color: 'var(--ink-700)',
                }}>
                  <div style={{ fontSize: 16, color: 'var(--ink-900)', marginBottom: 6, fontWeight: 500 }}>interpretation</div>
                  <div style={{ color: 'var(--ink-500)' }}>
                    <span style={{ fontStyle: 'italic' }}>n.</span> the action of explaining the meaning of something.
                  </div>
                  <div style={{
                    marginTop: 12, padding: '8px 10px', borderLeft: '2px solid var(--accent)',
                    background: 'var(--accent-soft)', color: 'var(--accent-ink)',
                    fontSize: 12.5, fontStyle: 'italic', borderRadius: '0 4px 4px 0',
                  }}>
                    彼の解釈は独創的だ — his interpretation is original.
                  </div>
                </div>
              </div>

              {/* Image drop */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--ink-500)', fontWeight: 600, marginBottom: 8 }}>Attachment</div>
                <div style={{
                  border: '1.5px dashed var(--ink-200)', borderRadius: 'var(--r-sm)',
                  padding: 18, display: 'flex', alignItems: 'center', gap: 12,
                  color: 'var(--ink-500)', fontSize: 13,
                }}>
                  <Icon name="image" size={18}/>
                  <div>
                    <div style={{ color: 'var(--ink-700)' }}>Drop image or audio</div>
                    <div style={{ fontSize: 11.5 }}>PNG, JPG, MP3 — up to 10MB</div>
                  </div>
                </div>
              </div>

              {/* Meta */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--ink-500)', fontWeight: 600, marginBottom: 10 }}>Tags</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['noun', 'n3', 'abstract'].map(t => (
                    <span key={t} style={{
                      padding: '4px 10px', borderRadius: 999, fontSize: 12,
                      background: 'var(--bg-raised)', border: '1px solid var(--ink-200)',
                      display: 'flex', alignItems: 'center', gap: 5,
                    }}>
                      {t}
                      <span style={{ color: 'var(--ink-500)', fontSize: 10 }}>×</span>
                    </span>
                  ))}
                  <button style={{ padding: '4px 10px', borderRadius: 999, fontSize: 12, color: 'var(--ink-500)', border: '1px dashed var(--ink-200)' }}>
                    + tag
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
                <div>
                  <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--ink-500)', fontWeight: 600, marginBottom: 8 }}>Difficulty</div>
                  <div style={{
                    padding: '8px 12px', borderRadius: 'var(--r-sm)',
                    background: 'var(--bg-raised)', border: '1px solid var(--ink-200)',
                    fontSize: 13, display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <div style={{ width: 7, height: 7, borderRadius: 4, background: 'var(--hard)' }}/>
                    Hard
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--ink-500)', fontWeight: 600, marginBottom: 8 }}>Next review</div>
                  <div style={{
                    padding: '8px 12px', borderRadius: 'var(--r-sm)',
                    background: 'var(--bg-raised)', border: '1px solid var(--ink-200)',
                    fontSize: 13, display: 'flex', alignItems: 'center', gap: 8,
                    color: 'var(--accent-strong)', fontWeight: 500,
                  }}>
                    <Icon name="clock" size={12}/>
                    Today
                  </div>
                </div>
              </div>

              <button style={{
                width: '100%', padding: '11px', borderRadius: 'var(--r-sm)',
                background: 'var(--ink-900)', color: 'var(--bg-canvas)',
                fontSize: 13.5, fontWeight: 500,
              }}>Save changes</button>
            </div>
          </aside>
        </main>
      </div>
    </AppFrame>
  );
}

window.DeckDetail = DeckDetail;
