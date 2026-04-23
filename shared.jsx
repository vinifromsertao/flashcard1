// Shared building blocks for the flashcard app screens.
// Every screen wraps its content in <AppFrame> which sets up fonts, tokens,
// light/dark via className, and a grain overlay.

function AppFrame({ children, theme = 'light', accent, style, noPad, grain = true }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current) return;
    if (accent) {
      ref.current.style.setProperty('--accent', accent.accent);
      ref.current.style.setProperty('--accent-strong', accent.strong);
      ref.current.style.setProperty('--accent-soft', accent.soft);
      ref.current.style.setProperty('--accent-ink', accent.ink);
    }
  }, [accent]);
  return (
    <div
      ref={ref}
      className={theme === 'dark' ? 'theme-dark' : ''}
      style={{
        width: '100%', height: '100%',
        background: 'var(--bg-canvas)',
        color: 'var(--ink-900)',
        fontFamily: 'var(--font-ui)',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {grain && (
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'var(--grain)',
          mixBlendMode: theme === 'dark' ? 'screen' : 'multiply',
          opacity: theme === 'dark' ? 0.25 : 0.55,
          pointerEvents: 'none',
          zIndex: 1,
        }} />
      )}
      <div style={{ position: 'relative', zIndex: 2, height: '100%', padding: noPad ? 0 : undefined }}>
        {children}
      </div>
    </div>
  );
}

// Reusable ink icon set — all stroke-based, no emoji
const Icon = ({ name, size = 16, stroke = 1.6, style }) => {
  const paths = {
    deck: <><rect x="3" y="5" width="14" height="12" rx="2"/><path d="M6 5V3h11v11h-2"/></>,
    plus: <><path d="M10 4v12M4 10h12"/></>,
    search: <><circle cx="9" cy="9" r="5.5"/><path d="M13 13l3.5 3.5"/></>,
    play: <><path d="M6 4l10 6-10 6z" fill="currentColor" stroke="none"/></>,
    flame: <><path d="M10 2.5s3 3 3 6a3 3 0 11-6 0c0-1.5 1-2.5 1-2.5s-2 2-2 5a5 5 0 1010 0c0-4-6-8.5-6-8.5z"/></>,
    check: <><path d="M3.5 10l4 4 9-9"/></>,
    shuffle: <><path d="M3 5h3l8 10h3M3 15h3l2-2.5M13 6.5L15 5h3M14 2l3 3-3 3M14 12l3 3-3 3"/></>,
    chevron: <><path d="M7 4l6 6-6 6"/></>,
    dots: <><circle cx="5" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/></>,
    home: <><path d="M3 9l7-6 7 6v8a1 1 0 01-1 1h-4v-5h-4v5H4a1 1 0 01-1-1z"/></>,
    library: <><path d="M4 3v14M8 3v14M13 4l4 1-3 13-4-1z"/></>,
    stats: <><path d="M3 17h14M6 14V9M10 14V5M14 14v-7"/></>,
    settings: <><circle cx="10" cy="10" r="2.5"/><path d="M10 2v2M10 16v2M4 10H2M18 10h-2M4.5 4.5l1.4 1.4M14.1 14.1l1.4 1.4M4.5 15.5l1.4-1.4M14.1 5.9l1.4-1.4"/></>,
    image: <><rect x="3" y="4" width="14" height="12" rx="1.5"/><circle cx="7.5" cy="8.5" r="1.2"/><path d="M3 13l4-3 5 4 5-3"/></>,
    bold: <><path d="M6 4h5a3 3 0 010 6H6zM6 10h6a3 3 0 010 6H6z"/></>,
    italic: <><path d="M12 4H8M12 16H8M14 4l-4 12"/></>,
    list: <><path d="M7 5h10M7 10h10M7 15h10M3.5 5h.01M3.5 10h.01M3.5 15h.01"/></>,
    sound: <><path d="M4 8v4h3l4 3V5L7 8zM14 7a4 4 0 010 6M16.5 5a7 7 0 010 10"/></>,
    tag: <><path d="M3 3h7l7 7-7 7-7-7zM7 7h.01"/></>,
    clock: <><circle cx="10" cy="10" r="7"/><path d="M10 6v4l2.5 2"/></>,
    edit: <><path d="M4 14l1-4 8-8 3 3-8 8zM12 4l3 3M4 17h12"/></>,
    trash: <><path d="M4 6h12M8 6V4h4v2M6 6v10a1 1 0 001 1h6a1 1 0 001-1V6M9 10v4M11 10v4"/></>,
    duplicate: <><rect x="6" y="6" width="10" height="10" rx="1.5"/><path d="M4 14V5a1 1 0 011-1h9"/></>,
    star: <><path d="M10 2l2.5 5 5.5.8-4 3.9.9 5.5L10 14.5 5.1 17.2 6 11.7 2 7.8l5.5-.8z"/></>,
    arrow: <><path d="M4 10h12M12 6l4 4-4 4"/></>,
    sparkle: <><path d="M10 3v4M10 13v4M3 10h4M13 10h4M5.5 5.5l1.5 1.5M13 13l1.5 1.5M5.5 14.5L7 13M13 7l1.5-1.5"/></>,
    lang: <><path d="M3 6h7M6 4v2M5 10s2-4 4-4M4 11c3 0 5-1 6-3M12 17l3-9 3 9M13 14h4"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {paths[name]}
    </svg>
  );
};

// Keyboard key pill
const Kbd = ({ children, style }) => (
  <kbd style={{
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 500,
    padding: '2px 6px',
    minWidth: 20,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-raised)',
    color: 'var(--ink-700)',
    border: '1px solid var(--ink-200)',
    borderBottomWidth: 2,
    borderRadius: 5,
    lineHeight: 1.2,
    ...style,
  }}>{children}</kbd>
);

// Small numeric tick mark used in stats
const Dot = ({ filled, tone = 'accent', size = 6 }) => (
  <span style={{
    width: size, height: size, borderRadius: size,
    background: filled ? `var(--${tone === 'accent' ? 'accent' : tone})` : 'var(--ink-200)',
    display: 'inline-block',
  }} />
);

// Surface card
function Card({ children, style, padded = true, raised, accent, elevated, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: raised ? 'var(--bg-raised)' : 'var(--bg-surface)',
      borderRadius: 'var(--r-lg)',
      border: '1px solid var(--ink-100)',
      boxShadow: elevated ? '0 1px 0 var(--ink-100), 0 8px 24px -12px rgba(40,30,20,0.12)' : 'none',
      padding: padded ? 20 : 0,
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}>{children}</div>
  );
}

// Sidebar used by dashboard/library/deck screens
function Sidebar({ active = 'home', compact }) {
  const items = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'library', icon: 'library', label: 'Library' },
    { id: 'stats', icon: 'stats', label: 'Progress' },
    { id: 'settings', icon: 'settings', label: 'Settings' },
  ];
  return (
    <aside style={{
      width: compact ? 64 : 220,
      background: 'var(--bg-sunken)',
      borderRight: '1px solid var(--ink-100)',
      padding: compact ? '20px 8px' : '22px 16px',
      display: 'flex', flexDirection: 'column',
      gap: 2,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 8px 18px' }}>
        <div style={{
          width: 26, height: 26, borderRadius: 7,
          background: 'var(--accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--accent-ink)', fontFamily: 'var(--font-display)',
          fontSize: 17, fontWeight: 500,
          fontStyle: 'italic',
        }}>f</div>
        {!compact && <div style={{
          fontFamily: 'var(--font-display)', fontSize: 20,
          fontStyle: 'italic', color: 'var(--ink-900)',
          letterSpacing: -0.3,
        }}>foliant</div>}
      </div>
      {items.map(it => (
        <button key={it.id} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: compact ? '10px 0' : '9px 10px',
          justifyContent: compact ? 'center' : 'flex-start',
          borderRadius: 'var(--r-sm)',
          background: active === it.id ? 'var(--bg-raised)' : 'transparent',
          color: active === it.id ? 'var(--ink-900)' : 'var(--ink-500)',
          fontSize: 14, fontWeight: 500,
          boxShadow: active === it.id ? '0 1px 0 var(--ink-100)' : 'none',
          border: active === it.id ? '1px solid var(--ink-100)' : '1px solid transparent',
        }}>
          <Icon name={it.icon} size={17} />
          {!compact && <span>{it.label}</span>}
        </button>
      ))}
      <div style={{ flex: 1 }} />
      {!compact && (
        <div style={{
          background: 'var(--bg-raised)', borderRadius: 'var(--r-md)',
          border: '1px solid var(--ink-100)', padding: 14, fontSize: 12.5,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent-strong)', fontWeight: 600, marginBottom: 4 }}>
            <Icon name="flame" size={13} /> 14 day streak
          </div>
          <div style={{ color: 'var(--ink-500)', lineHeight: 1.45 }}>
            12 cards due today. Keep the chain alive.
          </div>
        </div>
      )}
    </aside>
  );
}

Object.assign(window, { AppFrame, Icon, Kbd, Dot, Card, Sidebar });
