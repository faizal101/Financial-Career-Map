import { useState } from 'react';
import type { CSSProperties } from 'react';
import { SECTORS, PILLARS, ACCENTS } from './data';
import type { Sector, Category, Desk, SectorKey, PillarKey } from './data';
import DetailPanel from './DetailPanel';

interface Props {
  query?: string;
  onQueryChange?: (q: string) => void;
  onGoToCompany: (name: string) => void;
}

type StyleWithVars = CSSProperties & Record<`--${string}`, string>;

interface DeskGroup { sec: Sector; cat: Category; matches: Desk[]; }

export default function ColumnsView({ query = '', onQueryChange, onGoToCompany }: Props) {
  const [pillar, setPillar]     = useState<PillarKey | null>(null);
  const [sector, setSector]     = useState<SectorKey | null>(null);
  const [desk, setDesk]         = useState<Desk | null>(null);
  const [catOfDesk, setCatOfDesk] = useState<Category | null>(null);

  const selectedSectorObj = sector ? SECTORS.find(s => s.key === sector) ?? null : null;

  function selectPillar(key: PillarKey) {
    setPillar(key); setSector(null); setDesk(null); setCatOfDesk(null);
    onQueryChange?.('');
  }

  function selectSector(key: SectorKey) {
    setSector(key); setDesk(null); setCatOfDesk(null);
    onQueryChange?.('');
  }

  function selectDesk(deskObj: Desk, catObj: Category, sectorKey: SectorKey) {
    setDesk(deskObj);
    setCatOfDesk(catObj);
    const targetPillar = PILLARS.find(p => p.sectorKeys.includes(sectorKey));
    if (!targetPillar) return;
    if (pillar !== targetPillar.key || sector !== sectorKey) {
      setPillar(targetPillar.key);
      setSector(sectorKey);
    }
  }

  const deskSector = desk && sector ? SECTORS.find(s => s.key === sector) ?? null : null;

  function renderDeskItems() {
    const q = query.trim().toLowerCase();
    if (q) {
      const groups: DeskGroup[] = [];
      SECTORS.forEach(sec => {
        sec.categories.forEach(cat => {
          const matches = cat.desks.filter(d => d.name.toLowerCase().includes(q));
          if (matches.length) groups.push({ sec, cat, matches });
        });
      });
      if (!groups.length) {
        return (
          <div className="col-body center">
            <div className="col-empty">No desks found matching &ldquo;{query}&rdquo; globally.</div>
          </div>
        );
      }
      return (
        <div className="col-body">
          {groups.map(({ sec, cat, matches }) => (
            <div key={sec.key + cat.name}>
              <div className="cat-label animate-in">{cat.name}</div>
              {matches.map(d => (
                <button
                  key={d.name}
                  className={`node-btn${desk === d ? ` is-sel sel-${sec.key}` : ''}`}
                  style={{ '--dotc': ACCENTS[sec.key] } as StyleWithVars}
                  onClick={() => selectDesk(d, cat, sec.key)}
                >
                  <span className="node-dot" />{d.name}
                </button>
              ))}
            </div>
          ))}
        </div>
      );
    }

    if (!sector || !selectedSectorObj) {
      return (
        <div className="col-body center">
          <div className="col-empty">Pick a sector to see its desks or search terms directly above.</div>
        </div>
      );
    }

    return (
      <div className="col-body">
        {selectedSectorObj.categories.map(cat => (
          <div key={cat.name}>
            <div className="cat-label">{cat.name}</div>
            {cat.desks.map(d => (
              <button
                key={d.name}
                className={`node-btn${desk === d ? ` is-sel sel-${sector}` : ''}`}
                style={{ '--dotc': ACCENTS[sector] } as StyleWithVars}
                onClick={() => selectDesk(d, cat, sector)}
              >
                <span className="node-dot" />{d.name}
              </button>
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="map-box">
      {/* Pillar column */}
      <div className="map-col col-pillar">
        <div className="col-head">Track</div>
        <div className="col-body center">
          {PILLARS.map(p => {
            const color = p.key === 'fin' ? '#FF7A45' : '#CE9E3A';
            return (
              <button
                key={p.key}
                className={`node-btn${pillar === p.key ? ` is-sel sel-${p.key}` : ''}`}
                style={{ '--dotc': color } as StyleWithVars}
                onClick={() => selectPillar(p.key)}
              >
                <span className="node-dot" />{p.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sector column */}
      <div className="map-col col-sector">
        <div className="col-head">Sector</div>
        {!pillar ? (
          <div className="col-body center">
            <div className="col-empty animate-in">Pick a track on the left to see its sectors.</div>
          </div>
        ) : (
          <div className="col-body center">
            {PILLARS.find(p => p.key === pillar)!.sectorKeys.map(key => {
              const sec = SECTORS.find(s => s.key === key)!;
              return (
                <button
                  key={key}
                  className={`node-btn animate-in${sector === key ? ` is-sel sel-${key}` : ''}`}
                  style={{ '--dotc': ACCENTS[key] } as StyleWithVars}
                  onClick={() => selectSector(key)}
                >
                  <span className="node-dot" />{sec.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Desk column */}
      <div className="map-col col-desk">
        <div className="col-head">Desk</div>
        {renderDeskItems()}
      </div>

      {/* Detail column */}
      <div className="map-col" style={{ display: 'flex', flexDirection: 'column' }}>
        {desk ? (
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <DetailPanel
              sector={deskSector ?? undefined}
              cat={catOfDesk ?? undefined}
              desk={desk}
              onGoToCompany={onGoToCompany}
            />
          </div>
        ) : (
          <>
            <div className="col-head">Detail</div>
            <div className="col-body" style={{ flex: 1 }}>
              <DetailPanel desk={null} onGoToCompany={onGoToCompany} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
