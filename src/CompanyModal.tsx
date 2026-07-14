import type { CSSProperties } from 'react';
import { TIER_ACCENT, TIER_TINT } from './data';
import type { Company } from './data';
import { initialsFor } from './CompaniesView';

interface Props {
  company: Company | null;
  onClose: () => void;
  onGoToDesk: (name: string) => void;
}

type StyleWithVars = CSSProperties & Record<`--${string}`, string>;

export default function CompanyModal({ company, onClose, onGoToDesk }: Props) {
  if (!company) return null;

  const accent = TIER_ACCENT[company.tier];
  const tint   = TIER_TINT[company.tier];
  const chipStyle: StyleWithVars = { '--accent': accent, '--accent-tint': tint };

  return (
    <>
      <div className="company-scrim show" onClick={onClose} />
      <div className="company-modal show">
        <button
          className="node-panel-close"
          style={{ position: 'absolute', top: 16, right: 16 }}
          onClick={onClose}
        >
          ✕
        </button>
        <div className="cm-logo" style={{ background: accent }}>{initialsFor(company.name)}</div>
        <div className="cm-name">{company.name}</div>
        <div className="cm-tier" style={{ color: accent }}>Tier {company.tier} employer</div>
        <div className="field" style={{ marginTop: 18 }}>
          <h4>About</h4>
          <p className="field-text">{company.blurb}</p>
        </div>
        <div className="field">
          <h4>Desks &amp; roles they hire for</h4>
          <div className="chip-row">
            {company.services.map(s => (
              <button
                key={s}
                className="chip chip-btn"
                type="button"
                style={chipStyle}
                onClick={() => onGoToDesk(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <h4>Salary range</h4>
          <div className="field-placeholder">Add this company&apos;s local salary band.</div>
        </div>
      </div>
    </>
  );
}
