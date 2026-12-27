# MetaMirror Tools (`metamirror.club`)

Official brand and verification hub for **MetaMirror Tools** — an independent software studio building **100% browser-local privacy tax, VAT, expense reconciliation, and B2B compliance software**.

- **Official Hub**: https://metamirror.club/
- **Amazon EU/UK VAT Invoice Auditor**: https://amazon-vat.metamirror.club/
- **Coupang Expense Reconciler (KR)**: https://coupang.metamirror.club/
- **Support**: support@metamirror.club

## Architecture & Privacy Principles

- **Zero Third-Party Network Requests**: Pure semantic HTML5, static CSS, and progressive-enhancement vanilla JavaScript with zero external fonts, zero external CDNs, and zero analytics or tracking scripts.
- **Browser-Local MV3 Extensions**: Published Chrome Extensions request only minimal Manifest V3 permissions (`storage`, `activeTab`, `downloads`) scoped to explicit storefront domains, keeping all order records, invoices, and exports strictly on the user's device.
- **Open-Source B2B Compliance MCPs**: Public Model Context Protocol (MCP) repositories for EU VIES VAT & FX verification, video safety gating, and CPSC lab/CAS compliance.

## Repository Structure

```text
.
├── index.html       # Semantic brand hub, inline SVG architecture diagram & Schema.org JSON-LD
├── styles.css       # Institutional light-canvas design system & responsive mobile layout
├── app.js           # Progressive-enhancement mobile drawer, MV3 manifest tabs & diagnostics filter
├── sitemap.xml      # Search engine sitemap
├── robots.txt       # Crawler directives
├── CNAME            # GitHub Pages custom domain (metamirror.club)
└── .nojekyll        # Direct static asset serving on GitHub Pages
```

## Independent Publisher Notice

MetaMirror Tools is an independent third-party software publisher and is not affiliated with Amazon.com, Inc., Coupang Corp., HMRC, BZSt, Korean National Tax Service (Hometax), QuickBooks, Xero, DATEV, or Google. Optional Pro licenses and 14-day refunds are processed by Creem (`creem.io`) as Merchant of Record.
