type ViewKey = 'main' | 'career' | 'companies' | 'articles';

interface Props {
  currentView: ViewKey;
  onSwitch: (v: ViewKey) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

const NAV_ITEMS: { key: ViewKey; label: string }[] = [
  { key: 'main',      label: 'Home' },
  { key: 'career',    label: 'Sector Map' },
  { key: 'companies', label: 'Company Matrix' },
  { key: 'articles',  label: 'Articles' },
];

export default function TopBar({ currentView, onSwitch, darkMode, onToggleDark }: Props) {
  return (
    <div className="topbar">
      <div className="brand">
        <div className="brand-mark" />
        <div className="brand-name">Finance Career Map</div>
      </div>
      <div className="nav-pill">
        {NAV_ITEMS.map(item => (
          <button
            key={item.key}
            className={`nav-btn${currentView === item.key ? ' active' : ''}`}
            onClick={() => onSwitch(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div style={{ justifySelf: 'end', display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          onClick={onToggleDark}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            border: '1px solid var(--line)', background: 'var(--card)', color: 'var(--ink)',
            width: 34, height: 34, borderRadius: '50%', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15,
            transition: 'background .15s ease, border-color .15s ease',
          }}
        >
          {darkMode ? '☀' : '☽'}
        </button>
        <div className="avatar">E</div>
      </div>
    </div>
  );
}

export type { ViewKey };
