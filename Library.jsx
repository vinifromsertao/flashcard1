// Library — deck list view with search, filters, grid of decks

function Library({ theme = 'light' }) {
  const decks = [
    { title: 'Japanese — N3 vocabulary', subject: 'Languages', cards: 400, due: 8, pct: 0.62, tag: 'kanji', color: 'oklch(0.93 0.028 160)', ink: 'oklch(0.32 0.06 160)' },
    { title: 'Spanish — B1 grammar', subject: 'Languages', cards: 180, due: 4, pct: 0.71, tag: 'subjunctive', color: 'oklch(0.93 0.03 60)', ink: 'oklch(0.35 0.06 50)' },
    { title: 'Anatomy — skeletal system', subject: 'Medicine', cards: 92, due: 0, pct: 1, tag: 'bones', color: 'oklch(0.92 0.025 260)', ink: 'oklch(0.35 0.06 260)' },
    { title: 'Anatomy — muscular system', subject: 'Medicine', cards: 118, due: 12, pct: 0.3, tag: 'muscles', color: 'oklch(0.92 0.025 260)', ink: 'oklch(0.35 0.06 260)' },
    { title: 'Algorithms refresher', subject: 'CS', cards: 64, due: 3, pct: 0.44, tag: 'graphs', color: 'oklch(0.93 0.025 45)', ink: 'oklch(0.35 0.06 35)' },
    { title: 'World history — 19th c.', subject: 'History', cards: 142, due: 0, pct: 0.85, tag: 'europe', color: 'oklch(0.93 0.02 320)', ink: 'oklch(0.35 0.05 320)' },
    { title: 'Organic chemistry', subject: 'Science', cards: 210, due: 15, pct: 0.12, tag: 'reactions', color: 'oklch(0.93 0.03 140)', ink: 'oklch(0.32 0.07 140)' },
    { title: 'GRE vocabulary', subject: 'Test prep', cards: 500, due: 22, pct: 0.18, tag: 'verbal', color: 'oklch(0.93 0.03 20)', ink: 'oklch(0.35 0.06 20)' },
  ];

  const tags = ['All', 'Languages', 'Science', 'Medicine', 'History', 'CS', 'Test prep'];

  return (
    <AppFrame theme={theme}>
      <div style={{ display: 'flex', height: '100%' }}>
        <Sidebar active="library" />
        <main style={{ flex: 1, overflow: 'auto' }}>
          <div style={{ padding: '36px 48px 24px', borderBottom: '1px solid var(--ink-100)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 13, color: 'var(--ink-500)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 4 }}>
                  Library
                </div>
                <h1 style={{
                  fontFamily: 'var(--font-display)', fontStyle: 'italic',
                  fontSize: 44, lineHeight: 1, margin: 0,
                  letterSpacing: -1, fontWeight: 400,
                }}>Your decks</h1>
              </div>
              <button style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 16px', borderRadius: 'var(--r-sm)',
                background: 'var(--ink-900)', color: 'var(--bg-canvas)',
                fontSize: 14, fontWeight: 500,
              }}>
                <Icon name="plus" size={14} /> New deck
              </button>
            </div>

            {/* Search + filters */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div style={{
                flex: 1, display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 14px', borderRadius: 'var(--r-sm)',
                background: 'var(--bg-raised)', border: '1px solid var(--ink-200)',
              }}>
                <Icon name="search" size={15} style={{ color: 'var(--ink-500)' }}/>
                <input placeholder="Search decks, cards, or tags…" style={{
                  border: 0, background: 'transparent', outline: 'none',
                  flex: 1, fontSize: 14, color: 'var(--ink-900)',
                }} />
                <Kbd>/</Kbd>
              </div>
              <div style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 'var(--r-sm)', background: 'var(--bg-sunken)', border: '1px solid var(--ink-100)' }}>
                <button style={{
                  padding: '6px 10px', borderRadius: 5,
                  background: 'var(--bg-raised)', fontSize: 12.5, fontWeight: 500,
                  color: 'var(--ink-900)', border: '1px solid var(--ink-100)',
                }}>Grid</button>
                <button style={{ padding: '6px 10px', fontSize: 12.5, color: 'var(--ink-500)' }}>Table</button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6, marginTop: 16, flexWrap: 'wrap' }}>
              {tags.map((t, i) => (
                <button key={t} style={{
                  padding: '6px 12px', borderRadius: 999,
                  fontSize: 12.5, fontWeight: 500,
                  background: i === 0 ? 'var(--ink-900)' : 'var(--bg-raised)',
                  color: i === 0 ? 'var(--bg-canvas)' : 'var(--ink-700)',
                  border: i === 0 ? '1px solid var(--ink-900)' : '1px solid var(--ink-200)',
                }}>{t}</button>
              ))}
              <div style={{ flex: 1 }} />
              <button style={{ fontSize: 12.5, color: 'var(--ink-500)', display: 'flex', alignItems: 'center', gap: 6 }}>
                Sort: Recently studied <Icon name="chevron" size={10} style={{ transform: 'rotate(90deg)' }}/>
              </button>
            </div>
          </div>

          <div style={{ padding: '24px 48px 60px' }}>
            <div style={{ fontSize: 12, color: 'var(--ink-500)', marginBottom: 14, letterSpacing: 0.3, textTransform: 'uppercase' }}>
              {decks.length} decks · 1,706 cards
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
              {decks.map((d, i) => (
                <Card key={i} padded={false} style={{ overflow: 'hidden', cursor: 'pointer' }}>
                  <div style={{ background: d.color, padding: '16px 16px 20px', color: d.ink, position: 'relative' }}>
                    <div style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600, opacity: 0.85 }}>
                      {d.subject}
                    </div>
                    <div style={{ marginTop: 18, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 26, lineHeight: 1, letterSpacing: -0.5 }}>
                      {d.pct === 1 ? '✓' : Math.round(d.pct * 100) + '%'}
                    </div>
                    <button style={{
                      position: 'absolute', top: 12, right: 12,
                      width: 26, height: 26, borderRadius: 6,
                      color: d.ink, opacity: 0.7,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon name="dots" size={14}/>
                    </button>
                  </div>
                  <div style={{ padding: 16 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 500, lineHeight: 1.3, marginBottom: 4, minHeight: 38 }}>{d.title}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--ink-500)', marginBottom: 12 }}>
                      <Icon name="tag" size={10} />
                      <span>{d.tag}</span>
                      <span style={{ opacity: 0.4 }}>·</span>
                      <span>{d.cards} cards</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, height: 4, background: 'var(--ink-100)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: (d.pct * 100) + '%', height: '100%', background: d.pct === 1 ? 'var(--good)' : 'var(--accent)' }}/>
                      </div>
                      <div style={{
                        fontSize: 11, fontWeight: 600,
                        color: d.due ? 'var(--accent-strong)' : 'var(--ink-500)',
                        fontFamily: 'var(--font-mono)',
                      }}>
                        {d.due ? d.due + ' due' : '—'}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </AppFrame>
  );
}

window.Library = Library;
