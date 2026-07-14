import type { CSSProperties } from 'react';
import { ACCENTS, TINTS } from './data';
import type { Sector, Category, Desk } from './data';

interface Props {
  sector?: Sector;
  cat?: Category;
  desk: Desk | null;
  onGoToCompany: (name: string) => void;
}

// React doesn't type CSS custom properties out of the box
type StyleWithVars = CSSProperties & Record<`--${string}`, string>;

export default function DetailPanel({ sector, cat, desk, onGoToCompany }: Props) {
  if (!desk || !sector || !cat) {
    return (
      <div className="detail-empty animate-in">
        <p>Pick a desk from the list to open its details here.</p>
      </div>
    );
  }

  const accent = ACCENTS[sector.key];
  const tint   = TINTS[sector.key];
  const style: StyleWithVars = { '--accent': accent, '--accent-tint': tint };

  return (
    <div className="detail-wrap" style={style}>
      <div className="detail-top animate-in">
        <div className="detail-eyebrow" style={{ color: accent }}>{cat.name}</div>
        <div className="detail-title">{desk.name}</div>
        <div className="detail-sector">{sector.name}</div>
      </div>
      <div className="detail-scroll-area animate-in">
        <div className="field">
          <h4>Job description</h4>
          <p className="field-text">{desk.brief}</p>
        </div>
        <div className="field">
          <h4>Skills needed</h4>
          <div className="chip-row">
            <button className="chip chip-btn" type="button">Skill 1</button>
            <button className="chip chip-btn" type="button">Skill 2</button>
            <button className="chip chip-btn" type="button">Skill 3</button>
          </div>
        </div>
        <div className="field">
          <h4>Certifications</h4>
          <div className="chip-row">
            <button className="chip chip-btn" type="button">Certification 1</button>
          </div>
        </div>
        <div className="field">
          <h4>Top companies</h4>
          <div className="chip-row">
            <button className="chip chip-btn" type="button" onClick={() => onGoToCompany('Company A')}>Company A</button>
            <button className="chip chip-btn" type="button" onClick={() => onGoToCompany('Company B')}>Company B</button>
          </div>
        </div>
        <div className="field">
          <h4>Salary range</h4>
          <div className="chip-row"><span className="chip">View salary band</span></div>
        </div>
      </div>
    </div>
  );
}
