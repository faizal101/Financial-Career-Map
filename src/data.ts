// ---------- Types ----------

export type SectorKey = 'ibd' | 'cfs' | 'buy' | 'dev' | 'acci' | 'accp';
export type PillarKey = 'fin' | 'acc';
export type TierNum   = 1 | 2 | 3;

export interface Desk     { name: string; brief: string; }
export interface Category { name: string; desks: Desk[]; }
export interface Sector   { key: SectorKey; name: string; categories: Category[]; }
export interface Pillar   { key: PillarKey; name: string; sectorKeys: SectorKey[]; color: string; }
export interface Company  { name: string; tier: TierNum; blurb: string; services: string[]; }
export interface Article  { id: number; tag: string; title: string; accent: string; tint: string; }
export interface DeskHit  { sector: Sector; cat: Category; desk: Desk; }

// ---------- Constants ----------

export const ACCENTS: Record<SectorKey, string> = { ibd:'#FF7A45', cfs:'#6C93C7', buy:'#6FA37A', dev:'#9B8AC4', acci:'#CE9E3A', accp:'#C97A9B' };
export const TINTS: Record<SectorKey, string>   = { ibd:'#FFEBE0', cfs:'#E7EEF9', buy:'#E6F1E7', dev:'#EFEAF7', acci:'#FBF1DE', accp:'#F7E7EE' };

export const TIER_ACCENT: Record<TierNum, string> = { 1:'#E0913A', 2:'#6C93C7', 3:'#93958A' };
export const TIER_TINT: Record<TierNum, string>   = { 1:'#FCEEDC', 2:'#E7EEF9', 3:'#EEEEEA' };

export const SECTORS: Sector[] = [
  { key:'ibd', name:'Investment Banking Division (IBD) & Capital Markets', categories:[
    { name:'A. Structured Corporate Finance & Product Desks', desks:[
      { name:'M&A Execution Desk', brief:'As an M&A (Mergers and Acquisitions) analyst, your sole focus is helping companies buy, sell, or merge with other businesses. You spend your days built inside Excel spreadsheets running DCF (Discounted Cash Flow) models—which estimate a target company future cash flow to determine what it is worth today—and LBO (Leveraged Buyout) models to see if a buyer can profitably acquire the company using mostly borrowed money. This is done by taking the company historical financial performance and using it to forecast its future business lines, revenues, and profits. You usually sit directly with the companys management to understand the operational drivers behind their business, and depending on your bank, you might focus on one industry sector or cover all sectors broadly—though in Egypt, the latter generalist approach is much more likely due to the smaller market size. Because your clients cannot afford to overpay or buy a broken business, the rest of your grueling day is spent as a high-stakes project manager: making presentations and teaser documents to pitch the business to potential buyers, organizing thousands of secret corporate documents in virtual data rooms for the buyers to audit during due diligence, coordinating transaction timelines with army-sized teams of lawyers and tax advisors, and drafting marketing pitchbooks under tight deadlines.' },
      { name:'ECM Origination & Syndication', brief:'As an ECM (Equity Capital Markets) analyst, your core job is helping companies raise massive amounts of cash by selling slices of ownership (shares of stock) to public investors. You spend your days analyzing a company historical financial growth, market share, and capital needs to figure out exactly how many shares they should issue and at what potential valuation. This involves sitting with management to structure their growth story, translating their internal business plan into a polished prospectus, and determining whether they can launch a sector-specific offering—though in a smaller market like Egypt, you will naturally work across all sectors, taking real estate, consumer goods, or tech companies public on the EGX. Because successfully launching an IPO or a block trade depends entirely on market timing and investor appetite, the rest of your day is spent managing the intense marketing process: drafting roadshow presentations to pitch the company to institutional funds, jumping on endless calls for bookbuilding—where you register orders from giant fund managers to see who will buy the stock and at what price—and heavily coordinating with sales, trading, and legal teams to ensure the offering complies with financial regulations and prices perfectly.' },
      { name:'DCM Underwriting', brief:'As a DCM (Debt Capital Markets) analyst, your daily responsibility is helping corporations or governments borrow billions of dollars by issuing bonds, which are essentially tradeable, corporate IOUs. You spend your time deeply analyzing a client historical balance sheet, cash flows, and existing debt levels to calculate their creditworthiness and determine how much new debt they can safely take on. This requires sitting down with the client treasury team to understand their funding needs and matching them with current macroeconomic trends, inflation rates, and central bank policies to advise them on interest rates—a task that requires you to cover everything from sovereign government debt to corporate paper, especially in Egypt where the bond market is dominated by specific macroeconomic shifts. Because the success of a bond issue depends on matching the borrower needs with what investors demand, the rest of your fast-paced day is spent handling transaction logistics: drafting credit prospectuses that disclose the company financial health, coordinating with global rating agencies like Moodys or S&P to secure a credit rating, housing the debt structures into different maturity tranches, and scrambling to manage reverse inquiries where institutional investors come to you requesting specific debt structures under tight market windows.' },
      { name:'Leveraged Finance / Financial Sponsors', brief:'As a Leveraged Finance analyst, your role is to engineer the aggressive, high-risk loans and junk bonds used by private equity firms (financial sponsors) to buy out entire corporations. You spend your days building highly sensitive debt-capacity models, taking a target company historical cash flows and stripping them down to see how much debt the business can realistically support before risking default. You sit down with both the private equity investors and the target company management to understand their operational costs, testing how changes in their business lines will affect their ability to pay back heavy interest. While global bulge bracket banks have separate teams for this, in a compact market like Egypt, this work is often blended into broader corporate banking or M&A teams covering multiple sectors at once. Because these multi-billion-dollar debt packages carry immense risk for your bank, the rest of your day is spent acting as an internal and external coordinator: writing massive credit memos to defend the loan safety to your bank strict risk committee, drafting information memorandums to pitch the debt to other financial institutions, and organizing a syndicate of dozens of banks to split up and share the loan risk under strict deadlines.' },
      { name:'Restructuring & Liability Management', brief:'As a Restructuring analyst, you act as a financial emergency room doctor for distressed corporations that are drowning in debt and on the edge of total collapse. You spend your days building hyper-detailed, short-term liquidity models—most notably 13-week cash flow forecasts—by digging into the company daily historical spending to figure out exactly how much cash they need to keep the lights on and pay employee salaries by next Friday. You sit with a worried management team to audit their operational expenses, map out which business lines are bleeding money, and determine how to save the core business, a task that forces you to be a generalist across all sectors given that economic downturns in smaller markets like Egypt can hit multiple industries simultaneously. Because an impending default triggers aggressive legal battles, the rest of your highly tense day is spent in frantic project management mode: thoroughly analyzing old loan contracts to find legal loopholes, drafting restructuring proposals to pitch to angry creditor committees, coordinating tense daily negotiations for debt-for-equity swaps (convincing lenders to take company stock instead of cash), and preparing emergency legal documentation for bankruptcy court under extreme time pressure.' }
    ]},
    { name:'B. Coverage & Industry Groups', desks:[
      { name:'Financial Institutions Group (FIG)', brief:'Corporate finance coverage for banks, insurers, asset managers, and specialty finance firms with unique regulatory-capital metrics.' },
      { name:'Technology, Media & Telecom (TMT)', brief:'Coverage of SaaS, digital infrastructure, e-commerce, and hardware companies.' },
      { name:'Healthcare & Life Sciences', brief:'Coverage of pharmaceuticals, biotech pipeline valuations, medical devices, and healthcare provider services.' },
      { name:'Industrials, Automotive & Materials', brief:'Coverage of cyclical, heavy-manufacturing, chemicals, and global supply-chain enterprises.' },
      { name:'Consumer, Retail & FMCG', brief:'Coverage of omnichannel retail networks, food & beverage brands, and consumer product companies.' },
      { name:'Real Estate, Gaming & Lodging (REGAL)', brief:'Coverage of asset-heavy corporate structures, hospitality groups, and REIT issuances.' },
      { name:'Natural Resources & Energy Transition', brief:'Coverage of upstream/downstream oil & gas, mining, utilities, and utility-scale renewable infrastructure assets.' }
    ]}
  ]},
  { key:'cfs', name:'Corporate Finance & Strategy (Enterprise Side)', categories:[
    { name:'A. Strategic Planning, Modeling & Partnering', desks:[
      { name:'FP&A Track', brief:"The corporate forecasting engine — owns the master 3-statement model, rolling five-year forecasts, CapEx modeling, and budget variance tracking." },
      { name:'Commercial Finance & Business Partnering', brief:'Finance embedded inside operating segments, handling marketing ROI, customer lifetime value models, and pricing architecture.' },
      { name:'Strategic Pricing & Margin Optimization', brief:'Builds elasticity and yield-management models to optimize margins across global product lines.' }
    ]},
    { name:'B. Corporate Growth & Inorganic Capital Deployment', desks:[
      { name:'Corporate Development (Internal M&A)', brief:"The company's internal investment bank — identifies, values, and executes strategic acquisitions, joint ventures, and divestitures." },
      { name:'Post-Merger Integration (PMI)', brief:'Merges infrastructure, capital allocations, and payroll systems, and tracks synergies after an acquisition closes.' },
      { name:'Strategic Partnerships & Corporate VC', brief:"Manages the corporation's early-stage minority equity investments into startups aligned with long-term growth." }
    ]},
    { name:'C. Treasury, Capital Allocation & Financial Risk', desks:[
      { name:'Group Treasury & Capital Allocation', brief:'Optimizes the enterprise capital structure and designs dividend and share buyback programs.' },
      { name:'Financial Risk & Derivatives Hedging', brief:'Executes swaps, options, and forwards to hedge FX, interest rate, and commodity price exposures.' },
      { name:'Cash Positioning & Liquidity Mgmt', brief:'Manages daily cash runway, multi-currency intercompany lending, and notional cash pooling across subsidiaries.' },
      { name:'Banking Relations & Credit Facilities', brief:'Negotiates revolving credit facilities and bank lines, and ensures compliance with debt covenants.' }
    ]},
    { name:'D. External Capital Markets Communications', desks:[
      { name:'Investor Relations (IR)', brief:'Manages the interface with public market participants — quarterly earnings calls, regulatory disclosures, and sell-side analyst relationships.' }
    ]}
  ]},
  { key:'buy', name:'Buy-Side & Institutional Asset Management', categories:[
    { name:'A. Private Markets (Illiquid Capital)', desks:[
      { name:'Private Equity — LBO & Growth', brief:'Control-oriented investing into mature private companies or take-privates, focused on margin expansion and financial re-engineering.' },
      { name:'Venture Capital — Early & Late Stage', brief:'Deploys early-stage equity into high-growth startups based on product-market fit and scalability.' },
      { name:'Private Credit & Direct Lending', brief:'Non-bank lending — senior secured loans, unitranche debt, and subordinated facilities to mid-market companies.' },
      { name:'Special Situations & Distressed Debt', brief:'Capital allocation into distressed liabilities, restructurings, and corporate turnarounds.' },
      { name:'Infrastructure & Real Assets', brief:'Long-term capital into core infrastructure — airports, telecom towers — and real estate portfolios.' }
    ]},
    { name:'B. Public Markets (Liquid Capital)', desks:[
      { name:'Public Equities Long-Only', brief:'Fiduciary management of mutual funds and pension portfolios benchmarked against public indices.' },
      { name:'Hedge Fund — Long/Short Equity', brief:'Equity investing paired with short selling.' },
      { name:'Hedge Fund — Global Macro', brief:'Trading currencies, commodities, and sovereign bonds based on macroeconomic indicators to gauge structural setups.' },
      { name:'Hedge Fund — Event-Driven / Merger Arb', brief:'Capitalizes on pricing inefficiencies during corporate actions.' },
      { name:'Fixed Income & Credit Management', brief:'Actively manages sovereign bond portfolios, corporate high-yield debt, and money market instruments.' }
    ]}
  ]},
  { key:'dev', name:'Development Finance & Sovereign Wealth', categories:[
    { name:'Core Tracks', desks:[
      { name:'Project Finance / SPV Architecture', brief:'Structures non-recourse or limited-recourse debt and equity for standalone energy, transit, and mega-infrastructure assets.' },
      { name:'Development Finance Institutions (DFIs)', brief:'Capital allocation (IFC, EBRD) blending commercial underwriting standards with development and geopolitical impact criteria.' },
      { name:'Sovereign Wealth Management (SWFs)', brief:"Direct investment arms of national states managing fiscal surpluses for long-term generational wealth." },
      { name:'Sustainable Infrastructure & ESG Finance', brief:'Deploys capital through green bonds, sustainability-linked loans, and carbon-credit financing markets.' }
    ]}
  ]},
  { key:'acci', name:'Industry & Corporate Accounting', categories:[
    { name:'A. Controllership, Close & Reporting', desks:[
      { name:'Financial Accounting & Consolidation', brief:'Owns the General Ledger architecture, runs the monthly/quarterly/annual close, and produces consolidated statutory financials.' },
      { name:'Technical Accounting Policy Desk', brief:'Interprets and implements complex accounting standard shifts (IFRS 15/16, ASC 606/842) across deal structures.' },
      { name:'Subsidiary & Entity Accounting', brief:'Oversees localized geographic branches to ensure regional bookkeeping matches local compliance frameworks.' }
    ]},
    { name:'B. Cost, Inventory & Plant Control', desks:[
      { name:'Cost Accounting & Variance Analysis', brief:'Builds standard costing models, tracks COGS, and monitors raw-material and gross-margin variances across SKUs.' },
      { name:'Plant & Factory Controllership', brief:'Finance embedded inside manufacturing and distribution centers to audit yield, labor efficiency, and asset utilization.' },
      { name:'Inventory Control & Valuation', brief:'Tracks raw, WIP, and finished-goods inventory, and manages provisions for obsolescence and NRV write-downs.' }
    ]},
    { name:'C. Working Capital & Transactions', desks:[
      { name:'Procure-to-Pay / Accounts Payable', brief:'Manages cash outflows, matches purchase orders to vendor invoices, and optimizes Days Payable Outstanding.' },
      { name:'Order-to-Cash / Accounts Receivable', brief:'Manages invoicing pipelines, customer collections, and write-off / bad-debt provisions.' },
      { name:'Corporate Credit Risk Assessment', brief:"Evaluates buyers' balance-sheet strength to set commercial credit limits before shipping product." },
      { name:'T&E & Payroll Processing', brief:'Manages corporate cards, expense reimbursements, and employee payroll financial allocations.' }
    ]},
    { name:'D. Internal Audit & Governance', desks:[
      { name:'Internal Audit & Risk Mitigation', brief:'Independent evaluation of operations and system controls to prevent internal fraud and margin leakage.' },
      { name:'SOX Compliance & Internal Controls', brief:'Maintains and continuously tests internal control frameworks (Sarbanes-Oxley Section 404) across the enterprise.' }
    ]}
  ]},
  { key:'accp', name:'Public Accounting & Professional Services', categories:[
    { name:'A. Assurance & Transaction Advisory', desks:[
      { name:'External Statutory Audit', brief:'Independent third-party validation of financial statements, issuing an official audit opinion for public markets and regulators.' },
      { name:'Financial Due Diligence (FDD / QofE)', brief:"Dissects a target's historical ledger to calculate normalized EBITDA, working-capital pegs, and hidden liabilities for M&A buyers." },
      { name:'Valuation & Impairment Advisory', brief:'Independent fair-value assessments for intangible assets, goodwill impairment testing (IAS 36), and purchase price allocations.' }
    ]},
    { name:'B. Tax Advisory, Structuring & Recovery', desks:[
      { name:'Global Transfer Pricing', brief:"Designs arm's-length cross-border pricing for intercompany transactions to optimize global effective tax rate under OECD BEPS guidelines." },
      { name:'Corporate Tax Planning & Compliance', brief:'Advises on cross-border legal structures, handles local tax filings, and optimizes R&D tax credits.' },
      { name:'Indirect Tax, VAT & Customs Advisory', brief:'Manages VAT, GST, tariffs, and localized corporate withholding-tax exposure.' },
      { name:'Forensic Accounting & Corporate Recovery', brief:'Handles fraud investigations, cross-border asset tracing, litigation support, and restructuring advice during insolvencies.' }
    ]}
  ]}
];

export const PILLARS: Pillar[] = [
  { key:'fin', name:'Finance & Investment Track', sectorKeys:['ibd','cfs','buy','dev'], color:'var(--fin)' },
  { key:'acc', name:'Accounting & Governance Track', sectorKeys:['acci','accp'], color:'var(--acc)' }
];

export const COMPANIES: Company[] = [
  { name:'Company A', tier:1, blurb:'A placeholder Tier 1 employer — the kind of large, brand-name institution that anchors a whole desk of hiring every year.', services:['M&A Execution Desk','ECM Origination & Syndication','DCM Underwriting'] },
  { name:'Company B', tier:1, blurb:'A placeholder Tier 1 employer with a broad footprint across advisory and capital markets desks.', services:['Restructuring & Liability Management','Leveraged Finance / Financial Sponsors'] },
  { name:'Company C', tier:1, blurb:'A placeholder Tier 1 employer known for a deep buy-side and asset management bench.', services:['Private Equity — LBO & Growth','Public Equities Long-Only'] },
  { name:'Company D', tier:2, blurb:'A placeholder Tier 2 employer — a strong regional player with a smaller but active desk footprint.', services:['FP&A Track','Group Treasury & Capital Allocation'] },
  { name:'Company E', tier:2, blurb:'A placeholder Tier 2 employer with a growing corporate finance and strategy practice.', services:['Corporate Development (Internal M&A)','Investor Relations (IR)'] },
  { name:'Company F', tier:2, blurb:'A placeholder Tier 2 employer active in project and development finance.', services:['Project Finance / SPV Architecture','Sovereign Wealth Management (SWFs)'] },
  { name:'Company G', tier:3, blurb:'A placeholder Tier 3 employer — smaller headcount, but a real entry point into the field.', services:['Financial Accounting & Consolidation'] },
  { name:'Company H', tier:3, blurb:'A placeholder Tier 3 employer with a lean, generalist accounting team.', services:['External Statutory Audit'] },
  { name:'Company I', tier:3, blurb:'A placeholder Tier 3 employer offering early-career roles across a few small desks.', services:['Procure-to-Pay / Accounts Payable'] }
];

export const ARTICLES: Article[] = Array.from({length:12}, (_, i) => ({
  id: i+1,
  tag: 'Placeholder',
  title: `Article title placeholder ${i+1}`,
  accent: [ACCENTS.ibd, ACCENTS.cfs, ACCENTS.buy, ACCENTS.dev, ACCENTS.acci, ACCENTS.accp][i % 6]!,
  tint:   [TINTS.ibd,   TINTS.cfs,   TINTS.buy,   TINTS.dev,   TINTS.acci,   TINTS.accp][i % 6]!,
}));

export function findDeskByName(name: string): DeskHit | null {
  for (const sector of SECTORS) {
    for (const cat of sector.categories) {
      const desk = cat.desks.find(d => d.name === name);
      if (desk) return { sector, cat, desk };
    }
  }
  return null;
}

export function initialsFor(name: string): string {
  return name.replace('Company ', '').slice(0, 2).toUpperCase();
}

export const PILLAR_OF = {} as Record<SectorKey, string>;
PILLARS.forEach(p => p.sectorKeys.forEach(k => { PILLAR_OF[k] = p.name; }));
