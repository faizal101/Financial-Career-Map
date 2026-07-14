import { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { SECTORS, ACCENTS, TINTS, PILLAR_OF } from './data';
import type { Sector, Category, Desk } from './data';
import DetailPanel from './DetailPanel';

interface Props { onGoToCompany: (name: string) => void; }

interface RowMeta { sector: Sector; cat: Category; desk: Desk; y: number; }
interface CatMeta { sector: Sector; cat: Category; rowRefs: RowMeta[]; y: number; }
interface SectorEntry { el: HTMLElement; sector: Sector; }
interface CatEntry    { el: HTMLElement; sector: Sector; cat: Category; }
interface DeskEntry   { el: HTMLElement; sector: Sector; cat: Category; desk: Desk; }

export default function NodeMapView({ onGoToCompany }: Props) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const builtRef  = useRef(false);

  useEffect(() => {
    if (builtRef.current || !canvasRef.current) return;
    builtRef.current = true;

    const canvas  = canvasRef.current;
    const nodeBox = canvas.parentElement!;

    const ROW_H = 52, CAT_GAP = 14, SECTOR_GAP = 26, PILLAR_GAP = 42, START_Y = 54;
    const SECTOR_X = 26, SECTOR_W = 206;
    const CAT_X = 272, CAT_W = 206;
    const DESK_X = 522, DESK_W = 236;
    const DETAIL_X = DESK_X + DESK_W + 70;

    const availW  = nodeBox.clientWidth || 1200;
    const DETAIL_W = Math.max(360, availW - DETAIL_X - 40);

    const rows: RowMeta[] = [];
    const catMeta: CatMeta[] = [];
    let y = START_Y;
    let prevPillar: string | null = null;

    SECTORS.forEach((sector, si) => {
      const pName = PILLAR_OF[sector.key];
      if (pName !== prevPillar) {
        y += PILLAR_GAP;
        const lbl = document.createElement('div');
        lbl.className = 'node-pillar-label';
        lbl.style.left = SECTOR_X + 'px';
        lbl.style.top  = (y - 30) + 'px';
        lbl.textContent = pName;
        canvas.appendChild(lbl);
        prevPillar = pName;
      } else if (si > 0) {
        y += SECTOR_GAP;
      }

      sector.categories.forEach((cat, ci) => {
        if (ci > 0) y += CAT_GAP;
        const meta: CatMeta = { sector, cat, rowRefs: [], y: 0 };
        cat.desks.forEach(desk => {
          const row: RowMeta = { sector, cat, desk, y };
          rows.push(row);
          meta.rowRefs.push(row);
          y += ROW_H;
        });
        meta.y = meta.rowRefs.reduce((s, r) => s + r.y, 0) / meta.rowRefs.length;
        catMeta.push(meta);
      });
    });

    const mapHeight = Math.max(y + 30, START_Y + 460);
    const mapWidth  = Math.max(DETAIL_X + DETAIL_W + 20, availW);
    canvas.style.width  = mapWidth + 'px';
    canvas.style.height = mapHeight + 'px';

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width',  String(mapWidth));
    svg.setAttribute('height', String(mapHeight));
    canvas.appendChild(svg);

    function curve(x1: number, y1: number, x2: number, y2: number, color?: string, width?: string) {
      const midx = (x1 + x2) / 2;
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', `M ${x1} ${y1} C ${midx} ${y1}, ${midx} ${y2}, ${x2} ${y2}`);
      path.setAttribute('stroke', color ?? '#E3E0D6');
      path.setAttribute('stroke-width', width ?? '1.4');
      path.setAttribute('fill', 'none');
      svg.appendChild(path);
      return path;
    }

    const gradientFor = (key: string) =>
      `radial-gradient(130% 160% at 15% 15%, ${TINTS[key as keyof typeof TINTS]}, #ffffff 72%)`;

    const sectorEntries: SectorEntry[] = [];
    const catEntries:    CatEntry[]    = [];
    const deskEntries:   DeskEntry[]   = [];

    SECTORS.forEach(sector => {
      const cats = catMeta.filter(m => m.sector === sector);
      const secY = cats.reduce((s, m) => s + m.y, 0) / cats.length;
      const node = document.createElement('div');
      node.className = 'n-node n-sector';
      node.style.left = SECTOR_X + 'px';
      node.style.top  = (secY - 20) + 'px';
      node.innerHTML  = `<span class="n-sector-dot" style="background:${ACCENTS[sector.key]}"></span><span class="n-sector-label">${sector.name}</span>`;
      canvas.appendChild(node);
      sectorEntries.push({ el: node, sector });
      cats.forEach(m => curve(SECTOR_X + SECTOR_W - 16, secY, CAT_X, m.y, TINTS[sector.key]));
    });

    catMeta.forEach(m => {
      const node = document.createElement('div');
      node.className = 'n-node n-cat';
      node.style.left        = CAT_X + 'px';
      node.style.top         = (m.y - 20) + 'px';
      node.style.background  = gradientFor(m.sector.key);
      node.style.borderColor = ACCENTS[m.sector.key];
      node.textContent       = m.cat.name;
      canvas.appendChild(node);
      catEntries.push({ el: node, sector: m.sector, cat: m.cat });
      m.rowRefs.forEach(r => curve(CAT_X + CAT_W, m.y, DESK_X, r.y, TINTS[m.sector.key]));
    });

    const detailCurve = curve(DESK_X + DESK_W, START_Y + 20, DETAIL_X, START_Y + 20, '#E3E0D6', '2');
    detailCurve.style.display = 'none';

    const detailBox = document.createElement('div');
    detailBox.className  = 'n-detail';
    detailBox.style.left  = DETAIL_X + 'px';
    detailBox.style.top   = START_Y + 'px';
    detailBox.style.width = DETAIL_W + 'px';

    const detailRoot: Root = createRoot(detailBox);
    detailRoot.render(
      <div className="n-detail-empty">
        <p>Pick a desk from the map to open its details as a new branch here.</p>
      </div>
    );
    canvas.appendChild(detailBox);

    function focusChain(sector: Sector, cat: Category, deskEl: HTMLElement) {
      sectorEntries.forEach(o => o.el.classList.toggle('n-dim', o.sector !== sector));
      catEntries.forEach(o    => o.el.classList.toggle('n-dim', o.cat !== cat));
      deskEntries.forEach(o   => o.el.classList.toggle('n-dim', o.el !== deskEl));
    }

    let activeDeskEl: HTMLElement | null = null;

    rows.forEach(r => {
      const node = document.createElement('div');
      node.className        = 'n-node n-desk';
      node.style.left       = DESK_X + 'px';
      node.style.top        = (r.y - 20) + 'px';
      node.style.background = gradientFor(r.sector.key);
      node.style.borderColor = ACCENTS[r.sector.key];
      node.textContent      = r.desk.name;

      node.addEventListener('click', () => {
        activeDeskEl?.classList.remove('n-active');
        activeDeskEl = node;
        node.classList.add('n-active');
        focusChain(r.sector, r.cat, node);

        const boxTop = r.y - 20;
        detailBox.style.top         = boxTop + 'px';
        detailBox.style.borderColor = ACCENTS[r.sector.key];

        detailRoot.render(
          <DetailPanel sector={r.sector} cat={r.cat} desk={r.desk} onGoToCompany={onGoToCompany} />
        );

        const midY = boxTop + 24;
        const cx   = (DESK_X + DESK_W + DETAIL_X) / 2;
        detailCurve.setAttribute('d', `M ${DESK_X + DESK_W} ${r.y} C ${cx} ${r.y}, ${cx} ${midY}, ${DETAIL_X} ${midY}`);
        detailCurve.setAttribute('stroke', ACCENTS[r.sector.key]);
        detailCurve.style.display = 'block';
      });

      canvas.appendChild(node);
      deskEntries.push({ el: node, sector: r.sector, cat: r.cat, desk: r.desk });
    });
  }, [onGoToCompany]);

  return (
    <div className="node-box">
      <div className="node-canvas" ref={canvasRef} />
    </div>
  );
}
