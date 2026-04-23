// Dashboard — home screen, desktop

function Dashboard({ theme = 'light' }) {
  return (
    <AppFrame theme={theme}>
      <div style={{ display: 'flex', height: '100%' }}>
        <Sidebar active="home" />
        <main style={{ flex: 1, overflow: 'auto', padding: '36px 48px 60px' }}>
          {/* Greeting */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
            <div>
              <div style={{ fontSize: 13, color: 'var(--ink-500)', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 6 }}>
                Tuesday · April 21
              </div>
              <h1 style={{
                fontFamily: 'var(--font-display)', fontStyle: 'italic',
                fontSize: 56, lineHeight: 0.95, margin: 0,
                letterSpacing: -1.5, fontWeight: 400,
              }}>
                Good afternoon, Mira.
              </h1>
              <div style={{ fontSize: 16, color: 'var(--ink-500)', marginTop: 14, maxWidth: 480, lineHeight: 1.5 }}>
                12 cards are due for review across three decks. A short session is all you need.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 14px', borderRadius: 'var(--r-sm)',
                background: 'var(--bg-raised)', border: '1px solid var(--ink-200)',
                color: 'var(--ink-700)', fontSize: 14, fontWeight: 500,
              }}>
                <Icon name="plus" size={14} /> New deck
              </button>
              <button style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 16px', borderRadius: 'var(--r-sm)',
                background: 'var(--ink-900)', color: 'var(--bg-canvas)',
                fontSize: 14, fontWeight: 500,
              }}>
                <Icon name="play" size={12} /> Study now
              </button>
            </div>
          </div>

          {/* Stat strip */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 36,
          }}>
            {[
              { label: 'Due today', value: '12', sub: 'across 3 decks' },
              { label: 'Streak', value: '14', sub: 'days', icon: 'flame', tone: 'accent' },
              { label: 'Reviewed', value: '1,284', sub: 'all time' },
              { label: 'Retention', value: '92', sub: '% last 30 days' },
            ].map((s, i) => (
              <Card key={i} style={{ padding: 18 }}>
                <div style={{ fontSize: 12, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {s.icon && <Icon name={s.icon} size={12} style={{ color: 'var(--accent-strong)' }}/>}
                  {s.label}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{
                    fontFamily: 'var(--font-display)', fontSize: 44,
                    lineHeight: 1, letterSpacing: -1, fontWeight: 400,
                    fontStyle: s.icon ? 'italic' : 'normal',
                    color: s.tone === 'accent' ? 'var(--accent-strong)' : 'var(--ink-900)',
                  }}>{s.value}</span>
                  <span style={{ fontSize: 13, color: 'var(--ink-500)' }}>{s.sub}</span>
                </div>
              </Card>
            ))}
          </div>

          {/* Continue where you left off */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, margin: 0, color: 'var(--ink-700)', letterSpacing: -0.1 }}>
                Continue studying
              </h2>
              <button style={{ fontSize: 13, color: 'var(--ink-500)', display: 'flex', alignItems: 'center', gap: 4 }}>
                All decks <Icon name="chevron" size={12}/>
              </button>
            </div>

            <Card raised elevated padded={false}>
              <div style={{ display: 'flex', alignItems: 'stretch' }}>
                <div style={{
                  width: 140, background: 'var(--accent-soft)',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  padding: 18, color: 'var(--accent-ink)',
                }}>
                  <Icon name="lang" size={22} />
                  <div>
                    <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, opacity: 0.75 }}>Deck</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, lineHeight: 1 }}>
                      日本語 N3
                    </div>
                  </div>
                </div>
                <div style={{ flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--ink-500)', marginBottom: 4 }}>Last session · yesterday</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1.1, letterSpacing: -0.4 }}>
                      Japanese vocabulary — N3 kanji compounds
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 14 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ height: 6, background: 'var(--ink-100)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ width: '62%', height: '100%', background: 'var(--accent-strong)' }}/>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-500)', marginTop: 6 }}>
                        <span>248 / 400 learned</span>
                        <span>8 due today</span>
                      </div>
                    </div>
                    <button style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      padding: '10px 18px', borderRadius: 'var(--r-sm)',
                      background: 'var(--ink-900)', color: 'var(--bg-canvas)',
                      fontSize: 13.5, fontWeight: 500,
                    }}>
                      Resume <Icon name="arrow" size={12}/>
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Deck grid */}
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, margin: 0, color: 'var(--ink-700)' }}>
                Pinned decks
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              {[
                { title: 'Spanish — B1 grammar', sub: 'Languages', due: 4, total: 180, pct: 0.71, tone: 'oklch(0.93 0.03 60)', ink: 'oklch(0.35 0.06 50)', tag: 'subjunctive mood' },
                { title: 'Anatomy — skeletal', sub: 'Medicine', due: 0, total: 92, pct: 1, tone: 'oklch(0.92 0.025 260)', ink: 'oklch(0.35 0.06 260)', tag: 'complete · review' },
                { title: 'Algorithms refresher', sub: 'CS', due: 3, total: 64, pct: 0.44, tone: 'oklch(0.93 0.025 45)', ink: 'oklch(0.35 0.06 35)', tag: 'graph traversal' },
              ].map((d, i) => (
                <Card key={i} padded={false} style={{ overflow: 'hidden' }}>
                  <div style={{ background: d.tone, height: 66, padding: '14px 16px', display: 'flex', justifyContent: 'space-between', color: d.ink }}>
                    <div style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 }}>{d.sub}</div>
                    <Icon name="star" size={14} stroke={1.5} />
                  </div>
                  <div style={{ padding: 16 }}>
                    <div style={{ fontSize: 15.5, fontWeight: 500, lineHeight: 1.25, marginBottom: 4 }}>{d.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-500)', marginBottom: 14 }}>{d.tag}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, height: 4, background: 'var(--ink-100)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: (d.pct * 100) + '%', height: '100%', background: 'var(--accent)' }}/>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--ink-500)', fontFamily: 'var(--font-mono)' }}>
                        {Math.round(d.pct * 100)}%
                      </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-500)', marginTop: 10 }}>
                      <span>{d.total} cards</span>
                      <span style={{ color: d.due ? 'var(--accent-strong)' : 'var(--ink-500)', fontWeight: d.due ? 500 : 400 }}>
                        {d.due ? d.due + ' due' : 'caught up'}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div style={{
            marginTop: 48, padding: '28px 0', borderTop: '1px solid var(--ink-100)',
            fontFamily: 'var(--font-display)', fontStyle: 'italic',
            fontSize: 19, color: 'var(--ink-700)', textAlign: 'center', lineHeight: 1.45,
            letterSpacing: -0.2,
          }}>
            “Little by little, one travels far.”
            <div style={{ fontFamily: 'var(--font-ui)', fontStyle: 'normal', fontSize: 11, color: 'var(--ink-500)', letterSpacing: 0.5, textTransform: 'uppercase', marginTop: 8 }}>
              J.R.R. Tolkien
            </div>
          </div>
        </main>
      </div>
    </AppFrame>
  );
}

window.Dashboard = Dashboard;
