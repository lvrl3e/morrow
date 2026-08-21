# MORROW

**Trade Beyond Today.**

A visual identity and website concept for a fictional proprietary trading firm, built as a design/front-end portfolio piece. Morrow is not a real company — it does not offer real financial services, brokerage accounts, or funded trading capital. All figures, accounts, and trades shown throughout the site are simulated demo data.

## Pages

| Page | Description |
|---|---|
| [`index.html`](index.html) | Landing page — hero, Why Morrow, challenge/account tiers, how it works, trading conditions, dashboard preview, testimonials, FAQ, about, final CTA, footer |
| [`dashboard.html`](dashboard.html) | Simulated trader dashboard — balance, equity, P&L, drawdown, challenge progress, risk metrics, open positions, recent trades |

## Running it locally

No build step, no dependencies — plain HTML/CSS/JS. Any static file server works:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/index.html`. (Serving over `http://` rather than opening the file directly is recommended so the Google Fonts request behaves consistently.)

## Brand

**Palette** — cool, dark, institutional: ice-paper + charcoal navy as the primary identity, a muted steel-blue used sparingly as an accent:

| Token | Hex | Use |
|---|---|---|
| Paper | `#EDF0F4` | Page background |
| Surface | `#FBFCFE` | Card surfaces |
| Ink | `#141924` | Primary text, dark sections, buttons |
| Ink Muted | `#57647A` | Secondary accents |
| Accent | `#5C86A8` | Accent — tags, highlights, the logo's second stroke |
| Dark Text | `#171A21` | Body copy |
| Muted Text | `#6B7280` | Secondary copy |
| Profit Green | `#3F7D5A` | Positive P&L |
| Loss Red | `#B94A48` | Negative P&L |

**Type** — [Fraunces](https://fonts.google.com/specimen/Fraunces) (editorial serif) for headlines, [Archivo](https://fonts.google.com/specimen/Archivo) (neo-grotesk) for the wordmark, UI, and body copy, and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) for every numeric/data value — stat figures, table cells, spec rows, chart labels — for a denser, data-forward "trading terminal" feel.

**Layout** — deliberately dense: tight spacing scale, sharp corners (no pill shapes), compact headline sizes, sparklines on dashboard stat cards, and a monospace data layer throughout rather than an airy editorial rhythm.

**Logomark** — an abstract ascending zigzag (`assets/logomark.svg`): two upward strokes rising into a third, accent-colored segment that breaks past the previous peak. Reads as a forward-leaning "M" and a rising path at once — deliberately avoiding dollar signs, candlesticks, arrows, and other trading-cliché iconography. Provided as a symbol-only mark, wordmark-only, and combined lockups for both light and dark backgrounds (see `assets/`).

## Project structure

```
├── index.html            Landing page
├── dashboard.html         Trader dashboard
├── css/
│   ├── tokens.css         Design tokens (color, type, spacing, motion)
│   ├── base.css           Reset + shared base styles
│   ├── components.css     Buttons, nav, cards, footer, logo, etc.
│   ├── landing.css        Landing-page sections
│   └── dashboard.css      Dashboard layout + components
├── js/
│   ├── main.js            Nav, scroll reveal, counters, FAQ accordion
│   └── dashboard.js       Dashboard counters, meters, chart, header shadow
└── assets/                Logo, favicon, wordmark, OG image (all SVG)
```

## Notes

- Fully responsive, mobile-first, semantic HTML with SEO/Open Graph metadata.
- Motion (logo draw-in, scroll reveals, counters, chart draw, ambient hero float) is kept subtle and respects `prefers-reduced-motion`.
- No frameworks, no bundler — everything is hand-authored HTML/CSS/vanilla JS.
