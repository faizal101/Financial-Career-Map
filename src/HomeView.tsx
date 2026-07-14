import { useState, useEffect, useRef } from 'react';
import { SECTORS, COMPANIES, ACCENTS, TINTS, TIER_ACCENT, TIER_TINT } from './data';
import type { Sector, Category, Desk, DeskHit } from './data';

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const ZOOM_BOXES_CONFIG = [
  { x: -560, y: -220, w: 220, h: 170, rot: -4 },
  { x: 560,  y: -200, w: 200, h: 160, rot: 4  },
  { x: 0,    y: -360, w: 180, h: 140, rot: -2 },
  { x: -460, y: 280,  w: 210, h: 160, rot: 3  },
  { x: 460,  y: 300,  w: 200, h: 150, rot: -3 }
];

interface Props {
  onGoToDesk: (sector: Sector, cat: Category, desk: Desk) => void;
  onGoToCompany: (name: string) => void;
}

export default function HomeView({ onGoToDesk, onGoToCompany }: Props) {
  const [query, setQuery] = useState('');
  const zoomTrackRef = useRef<HTMLDivElement>(null);
  const zoomTextRef  = useRef<HTMLDivElement>(null);
  const zoomBoxRefs  = useRef<(HTMLDivElement | null)[]>([]);

  /* Search logic */
  const q = query.trim().toLowerCase();
  const deskHits: DeskHit[] = [];
  if (q) {
    SECTORS.forEach(sector => sector.categories.forEach(cat => cat.desks.forEach(desk => {
      if (desk.name.toLowerCase().includes(q) || desk.brief.toLowerCase().includes(q)) {
        deskHits.push({ sector, cat, desk });
      }
    })));
  }
  const companyHits = q ? COMPANIES.filter(c => c.name.toLowerCase().includes(q)) : [];
  const noResults = q && !deskHits.length && !companyHits.length;

  /* Scroll-zoom effect */
  useEffect(() => {
    function onScroll() {
      const track = zoomTrackRef.current;
      const text = zoomTextRef.current;
      if (!track || !text || track.offsetParent === null) return;

      const rect = track.getBoundingClientRect();
      const trackHeight = track.offsetHeight;
      const viewport = window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / (trackHeight - viewport)));

      const textScale = 1 - progress * 0.5;
      text.style.transform = `scale(${textScale})`;
      text.style.opacity = String(progress > 0.82 ? Math.max(0, 1 - (progress - 0.82) / 0.18) : 1);

      zoomBoxRefs.current.forEach((el, i) => {
        if (!el) return;
        const b = ZOOM_BOXES_CONFIG[i]!;
        const local = Math.min(1, progress * 1.7);
        el.style.opacity   = String(local);
        el.style.transform = `translate(${b.x * local}px, ${b.y * local}px) scale(${0.4 + 0.6 * local}) rotate(${b.rot}deg)`;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="placeholder-view full show">
      {/* Hero */}
      <div className="home-hero">
        <div className="home-hero-inner">
          <h1 className="home-giant">EVERYTHING FINANCE<br />&amp; ACCOUNTING<br />IN EGYPT.</h1>
          <p className="home-hero-sub">One place to see the whole landscape — sectors, desks, employers, and pay — instead of piecing it together from scattered job posts and word of mouth.</p>
          <div className="search-wrap home-hero-search">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search desks, companies…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
          <div className="home-results">
            {noResults && <div className="home-empty">No matches yet — keep typing.</div>}
            {deskHits.slice(0, 8).map(hit => (
              <div
                key={hit.desk.name}
                className="home-result"
                onClick={() => onGoToDesk(hit.sector, hit.cat, hit.desk)}
              >
                <div>
                  <div className="hr-name">{hit.desk.name}</div>
                  <div className="hr-sub">{hit.sector.name}</div>
                </div>
                <span className="hr-tag" style={{ background: TINTS[hit.sector.key], color: ACCENTS[hit.sector.key] }}>Desk</span>
              </div>
            ))}
            {companyHits.map(company => (
              <div
                key={company.name}
                className="home-result"
                onClick={() => onGoToCompany(company.name)}
              >
                <div>
                  <div className="hr-name">{company.name}</div>
                  <div className="hr-sub">Tier {company.tier} employer</div>
                </div>
                <span className="hr-tag" style={{ background: TIER_TINT[company.tier], color: TIER_ACCENT[company.tier] }}>Company</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-glow" />
          <div className="hero-photo-card hpc-1" />
          <div className="hero-photo-card hpc-2" />
          <div className="hero-photo-card hpc-3" />
        </div>
      </div>

      {/* Hover boxes */}
      <div className="hover-box-row">
        <div className="hover-box hb-1">
          <div className="hb-icon">◆</div>
          <div className="hb-title">Placeholder title one</div>
          <div className="hb-text">Placeholder supporting text — this card will describe one part of the platform.</div>
        </div>
        <div className="hover-box hb-2">
          <div className="hb-icon">◆</div>
          <div className="hb-title">Placeholder title two</div>
          <div className="hb-text">Placeholder supporting text — this card will describe another part of the platform.</div>
        </div>
        <div className="hover-box hb-3">
          <div className="hb-icon">◆</div>
          <div className="hb-title">Placeholder title three</div>
          <div className="hb-text">Placeholder supporting text — this card will describe a third part of the platform.</div>
        </div>
      </div>

      {/* Scroll zoom */}
      <div className="zoom-track" ref={zoomTrackRef}>
        <div className="zoom-sticky">
          <div className="zoom-text" ref={zoomTextRef}>First hand information</div>
          <div style={{ position: 'relative' }}>
            {ZOOM_BOXES_CONFIG.map((b, i) => (
              <div
                key={i}
                className="zoom-box"
                ref={el => { zoomBoxRefs.current[i] = el; }}
                style={{ width: b.w, height: b.h, marginLeft: -(b.w / 2), marginTop: -(b.h / 2) }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Final paragraph */}
      <div className="home-final">
        <p className="home-final-text">Every desk, employer, and pay band on this site is meant to be sourced from people who actually work in Egyptian finance and accounting — not scraped off a generic job board. As more practitioners contribute, the map gets sharper: real day-to-day descriptions, real hiring patterns, real numbers.</p>
      </div>
    </div>
  );
}
