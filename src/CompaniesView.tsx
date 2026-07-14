import { useEffect, useRef } from 'react';
import { COMPANIES, TIER_ACCENT } from './data';
import type { Company, TierNum } from './data';

interface Props { onOpenModal: (company: Company) => void; }

export function initialsFor(name: string): string {
  return name.replace('Company ', '').slice(0, 2).toUpperCase();
}

export default function CompaniesView({ onOpenModal }: Props) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const builtRef  = useRef(false);

  useEffect(() => {
    if (builtRef.current || !canvasRef.current) return;
    builtRef.current = true;

    const canvas = canvasRef.current;
    const size = 900, cx = size / 2, cy = size / 2;
    const RADII: Record<TierNum, number> = { 1: 150, 2: 260, 3: 370 };

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width',  String(size));
    svg.setAttribute('height', String(size));
    canvas.appendChild(svg);

    ([1, 2, 3] as TierNum[]).forEach(tier => {
      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', String(cx));
      circle.setAttribute('cy', String(cy));
      circle.setAttribute('r',  String(RADII[tier]));
      circle.setAttribute('fill',            'none');
      circle.setAttribute('stroke',          TIER_ACCENT[tier]);
      circle.setAttribute('stroke-opacity',  '0.35');
      circle.setAttribute('stroke-width',    '1.5');
      circle.setAttribute('stroke-dasharray','5 7');
      svg.appendChild(circle);

      const label = document.createElement('div');
      label.className   = 'orbit-tier-label';
      label.style.left  = (cx - 34) + 'px';
      label.style.top   = (cy - RADII[tier] - 18) + 'px';
      label.textContent = 'Tier ' + tier;
      label.style.color = TIER_ACCENT[tier];
      canvas.appendChild(label);
    });

    const hub = document.createElement('div');
    hub.className   = 'orbit-hub';
    hub.style.left  = (cx - 60) + 'px';
    hub.style.top   = (cy - 60) + 'px';
    hub.textContent = 'Egypt Finance Employers';
    canvas.appendChild(hub);

    ([1, 2, 3] as TierNum[]).forEach(tier => {
      const inTier = COMPANIES.filter(c => c.tier === tier);
      inTier.forEach((company, i) => {
        const angle = (-90 + i * (360 / inTier.length)) * Math.PI / 180;
        const x = cx + RADII[tier] * Math.cos(angle);
        const y = cy + RADII[tier] * Math.sin(angle);
        const node = document.createElement('div');
        node.className        = 'orbit-company';
        node.id               = 'orbit-' + company.name.replace(/\s+/g, '-');
        node.style.left       = (x - 66) + 'px';
        node.style.top        = (y - 50) + 'px';
        node.style.borderColor = TIER_ACCENT[tier];
        node.innerHTML        = `<div class="orbit-logo" style="background:${TIER_ACCENT[tier]}">${initialsFor(company.name)}</div><div class="orbit-name">${company.name}</div>`;
        node.addEventListener('click', () => onOpenModal(company));
        canvas.appendChild(node);
      });
    });
  }, [onOpenModal]);

  return (
    <div className="placeholder-view full show">
      <div className="hero-copy">
        <h1>The company universe.</h1>
        <p>Tier 1 employers orbit closest to the center, with Tier 2 and Tier 3 further out. Click any company to see what it does, which desks it hires for, and its pay bands.</p>
      </div>
      <div className="orbit-scroll">
        <div className="orbit-canvas" ref={canvasRef} />
      </div>
    </div>
  );
}

