# Investment Research Dashboard

Systematic long-term equity investment research tracker with live market data.

## Modules

### 1. Watchlist
- Live prices from Yahoo Finance (auto-refreshes every 5 min)
- 1-month sparkline charts
- 52-week range indicator
- Pipeline stage tracking (Screening → Ready to Act)
- Sortable & filterable
- Add/remove tickers on the fly

### 2. 13F Tracker
- Track fund manager holdings by quarter
- Action labels: New / Increased / Decreased / Sold / Unchanged
- **Multi-manager overlap detection** — highlights tickers held by 2+ managers
- Quick-links to SEC EDGAR for each manager
- Filterable by manager and action type

### 3. Stock Ideas
- Quick-capture: ticker, thesis, source, catalysts, notes
- Pipeline stage badges with counts
- Expandable cards with full detail view
- Inline editing
- Filter by stage, sort by date or ticker

## Pre-seeded Data
- **Watchlist**: DELL, QCOM + 17 screen candidates (GOOGL, AMZN, CRM, MU, FI, PFE, CI, TMO, FANG, GEV, LULU, STZ, CHTR, AMP, UBER, SNOW, ANET)
- **13F Managers**: Druckenmiller, Ackman, Klarman, Loeb, Tepper, Coleman, Laffont, Einhorn
- **Ideas**: DELL (Buy), QCOM (Buy), SNOW (Watch)

## Deploy on Replit

1. Create a new Repl → choose **Next.js** template
2. Delete all default files
3. Upload all files from this project (preserve directory structure)
4. Replit will auto-detect Next.js and run `npm install`
5. Click **Run** — dashboard will be live at your Repl URL

### Alternative: Manual setup
```bash
npm install
npm run dev
```

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Recharts (sparkline charts)
- Lucide React (icons)
- Yahoo Finance API (no key needed)

## File Structure
```
src/
├── app/
│   ├── api/yahoo/route.ts    # Yahoo Finance proxy
│   ├── globals.css            # Theme & animations
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main dashboard shell
├── components/
│   ├── WatchlistTab.tsx       # Live market data
│   ├── ThirteenFTab.tsx       # 13F fund manager tracker
│   ├── IdeasTab.tsx           # Stock ideas pipeline
│   ├── Sparkline.tsx          # Mini chart component
│   └── StageBadge.tsx         # Pipeline stage badge
└── lib/
    ├── types.ts               # TypeScript types
    ├── seed-data.ts           # Pre-loaded tickers & managers
    └── utils.ts               # Formatting helpers
```
