# Investment Strategy Builder

The Investment Strategy Builder is a zero-login planning tool that helps you design a simple, rational investment portfolio in minutes. Pick a preset or fine-tune the controls, generate an allocation, and walk away with a human-readable shopping list plus behavior guardrails.

![Investment Strategy Builder hero](./screenshot.png "Optional mockup placeholder")

## Features

- **Quick-start presets** – One-click cards prefill risk, portfolio type, and portfolio size so you can test scenarios fast.
- **Risk-aware inputs** – Synchronized slider + dropdown for risk tolerance, portfolio type guidance, and amount sliders up to $2M.
- **Local memory** – Your latest plan, preferences, and checklist state stay in the browser via `localStorage`.
- **Allocation intelligence** – Core/Growth/Stability buckets adapt to both portfolio type and the 0–100 risk slider.
- **Rich explanations** – Bucket cards, role tags, and tooltips describe the “why” behind each holding.
- **Interactive visuals** – A Chart.js pie chart, risk heat bar, and conservative comparison make risk easy to see.
- **Actionable plan** – Collapsible breakdowns, an interactive shopping checklist, and copy-to-clipboard export keep you moving.

## Getting Started

1. Clone or download this repository.
2. Open `index.html` in your browser (no build step required).
3. Choose a preset or adjust the risk slider, portfolio type, and total amount.
4. Click **Generate strategy** to review the allocation overview, detailed breakdown, and action plan.

## Allocation Model

1. **Base templates** – Each portfolio type (Conservative, Moderate, Aggressive Growth, Speculative) defines starting percentages for Core Index, Growth / Speculative, and Stability / Cashflow buckets.
2. **Risk slider adjustments** – Low risk levels shift a slice from Growth toward Stability; high risk pushes the other direction.
3. **Category mix** – Within each bucket, curated ETF/asset sleeves map to role tags (Core engine, Growth tilt, Income, Moonshot, etc.). Optional categories (e.g., thematic or crypto) appear only for higher-risk profiles.
4. **Risk score** – A 0–100 indicator blends bucket weights and any crypto exposure to surface expected volatility.

> ⚠️ These percentages are illustrative heuristics. Always adapt allocations to your own goals, constraints, and research.

## Technology

- HTML, modern CSS, and vanilla JavaScript (no build tooling required)
- [Chart.js](https://www.chartjs.org/) via CDN for the allocation pie chart
- `localStorage` for persisting the latest strategy client-side

## Roadmap Ideas

- Estimate future growth using optional monthly contributions
- Parse current holdings to offer rebalance suggestions
- Export plans as CSV or PDF and add sharing links
- Scenario analysis comparing multiple saved strategies

## Disclaimer

This planner is for educational purposes only and does not constitute financial, legal, or tax advice. Investing involves risk, including the possible loss of principal.
