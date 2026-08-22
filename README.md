# MORROW

**Trade Beyond Today.**

A visual identity and website concept for a fictional proprietary trading firm, built as a design/front-end portfolio piece. Morrow is not a real company — it does not offer real financial services, brokerage accounts, or funded trading capital. All figures, accounts, and trades shown throughout the site are simulated demo data.

## Pages

| Page | Description |
|---|---|
| [`index.html`](index.html) | Landing page — hero, trust stats, Why Morrow, challenge/account tiers (discount pricing), how it works, trading conditions, comparison table, dashboard preview, testimonials, FAQ, about, final CTA, footer |
| [`dashboard.html`](dashboard.html) | Simulated trader dashboard — balance, equity, P&L, drawdown, challenge progress, risk metrics, open positions, recent trades |

## Running it locally

No build step, no dependencies — plain HTML/CSS/JS. Any static file server works:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/index.html`. (Serving over `http://` rather than opening the file directly is recommended so the Google Fonts request behaves consistently.)

## Brand

**Palette** — dark-theme, high-energy prop-firm style: near-black backgrounds throughout with a bright neon-green accent for CTAs, ratings, and highlights:

| Token | Hex | Use |
|---|---|---|
| Paper | `#0A0D12` | Page background |
| Surface | `#12161D` | Card surfaces |
| Surface 2 | `#1A1F29` | Elevated panels (header, footer, banded sections) |
| Ink | `#F5F7FA` | Primary text (near-white) |
| Ink Muted | `#A6AFC0` | Secondary text on dark |
| Accent | `#39FF6A` | Primary CTA, links, highlights, logo's second stroke |
| Accent Deep | `#22C55E` | Button hover state |
| Muted Text | `#8A93A6` | Body copy on dark |
| Profit Green | `#39FF6A` | Positive P&L (shares the brand accent) |
| Loss Red | `#FF5C5C` | Negative P&L |

**Type** — [Archivo](https://fonts.google.com/specimen/Archivo) (neo-grotesk, up to Black 900) for headlines, UI, and body copy, and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) for every numeric/data value — stat figures, table cells, spec rows, chart labels — for a data-forward "trading terminal" feel.

**Layout** — bold and energetic: full-bleed dark sections, glowing neon-green CTA buttons, a lightning-bolt icon on primary actions, discount-style pricing (crossed-out price + sale price + promo code) on challenge cards, a trust-stats strip, testimonial cards with avatar initials + star ratings + simulated payout badges, and a "Morrow vs. Traditional Firms" comparison table.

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
