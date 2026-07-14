import { useState } from 'react';
import { SECTORS, ACCENTS } from './data';
import ColumnsView from './ColumnsView';
import NodeMapView from './NodeMapView';

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

interface Props { onGoToCompany: (name: string) => void; }

type MapMode = 'columns' | 'nodes';

export default function CareerView({ onGoToCompany }: Props) {
  const [mode, setMode] = useState<MapMode>('columns');
  const [query, setQuery] = useState('');

  return (
    <div className="page-viewport" style={{ display: 'flex' }}>
      <div className="hero-copy">
        <h1>Finance careers, mapped.</h1>
        <p>Demystifying the fragmented world of finance and accounting. Explore the exact tracks, specific desks, and key functions across every major macro-sector.</p>
      </div>

      <div className="legend">
        {SECTORS.map(s => (
          <span key={s.key}>
            <span className="dot" style={{ background: ACCENTS[s.key] }} />
            {s.name}
          </span>
        ))}
      </div>

      <div className="search-row">
        <div className="search-wrap">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search desks globally across all sectors..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <div className="view-toggle">
          <button
            className={`toggle-btn${mode === 'columns' ? ' active' : ''}`}
            onClick={() => setMode('columns')}
          >
            Columns
          </button>
          <button
            className={`toggle-btn${mode === 'nodes' ? ' active' : ''}`}
            onClick={() => setMode('nodes')}
          >
            Node Map
          </button>
        </div>
      </div>

      <div className="map-shell">
        {mode === 'columns' ? (
          <ColumnsView query={query} onQueryChange={setQuery} onGoToCompany={onGoToCompany} />
        ) : (
          <NodeMapView onGoToCompany={onGoToCompany} />
        )}
      </div>
    </div>
  );
}
