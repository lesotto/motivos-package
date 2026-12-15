# MotivOS — Service Drive to Sales

**by FuzeBox AI · complete launch package (v5)**

MotivOS agents work every repair order under the dealer's rules, then hand the team sellers who have said yes twice. Free data does the screening, paid data waits for interest, and every decision is on record.

![MotivOS website hero](docs/website-hero.jpg)

## What's in this package

| Folder | What it is |
|---|---|
| [`website/`](website/) | The simplified MotivOS site, in plain sales language. **Home** (`index.html`): the seven-step service-to-sale process, a working operator screen and a "put in your numbers" equity calculator. **Operator console** (`operator/index.html`): today's money board, with equity sliders, follow-up text, booking and marking a car bought. **Film** (`walkthrough/index.html`): the narrated walkthrough with jump-to chapters. Plain HTML/CSS/JS. |
| [`product-app/`](product-app/) | The MotivOS operator console (Next.js): dashboard, deal panel, data-staging configuration, insights and audit log, running on synthetic demo data. |
| [`one-pager/`](one-pager/) | One-pager v5 as a [PDF](one-pager/MotivOS-One-Pager-v5.pdf) and a [postable PNG](one-pager/MotivOS-One-Pager-v5.png), plus the HTML source and photography. |
| [`video/`](video/) | Three films (below). |

## Videos

| File | Length | What it shows |
|---|---|---|
| [`MotivOS-Narrated-Walkthrough-v5.mp4`](video/MotivOS-Narrated-Walkthrough-v5.mp4) | 1:25 | Narrated photoreal walkthrough of the product flow, ending with the John Dermody call to action |
| [`MotivOS-Website-Tour.mp4`](video/MotivOS-Website-Tour.mp4) | 2:04 | Tour of the simplified site: the sales process, the operator screen, the equity calculator, the operator console and the film page with chapters |
| [`MotivOS-Interactive-Animated-Walkthrough.mp4`](video/MotivOS-Interactive-Animated-Walkthrough.mp4) | 1:04 | The animated 8-step walkthrough from the interactive site |

![Website live system](docs/website-feeds.jpg)

## One-pager

<img src="docs/one-pager-preview.jpg" width="420" alt="MotivOS one-pager v5">

## Run it locally

**Website** (static, no build):

```bash
cd website
python3 -m http.server 8080
# open http://localhost:8080
```

**Product app** (Node 18+):

```bash
cd product-app
npm install
npm run build && npm start
# open http://localhost:3000
```

**Deploy:** import `website/` (static) or `product-app/` (Next.js) as separate projects in Vercel.

## Live links

- New site (live, organization visibility): https://motivosmodern.pplx.app
- Interactive walkthrough (original site): https://motivos-interactive.vercel.app/
- Operator console: https://motivos-interactive.vercel.app/v2

## Contact

John Dermody · FuzeBox AI · [John.Dermody@fuzebox.ai](mailto:John.Dermody@fuzebox.ai)

## Notes

Photography and footage are illustrative. Screens, event streams and the product app use synthetic demo data; every customer, vehicle and number shown is fictional, including Canyon Motors Group. Metrics marked as goals are pilot goals, not guarantees. Security features describe the platform's design, not a certification. Valuation and history data require the dealer group's own licensed API access.

© 2026 FuzeBox AI
