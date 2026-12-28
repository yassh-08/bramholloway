# Redesign Plan — Bram Holloway (*Patch & Milo: Ring-Bot Champs*)

## 1. Structural Design Inspiration

- **Primary Reference:** [`design/awesome-design-md/design-md/playstation/DESIGN.md`](../../design/awesome-design-md/design-md/playstation/DESIGN.md) (paired with mono scoreboard tags inspired by `theverge/DESIGN.md`)
  - **Why it fits:** PlayStation's **three-surface chapter architecture** alternates high-impact dark showcase stages, bright high-legibility daylight content bands, and bold electric-blue feature bands, while separating brand blue from a high-energy warm action orange (`commerce: #d53b00`).
- **Ring-Bot Arena Adaptation:**
  - **Arena Midnight Stage (`#0B1622` & `#122336`):** Matches the stadium spotlight backdrop of `assets/cover-book01.webp`, accented with subtle blueprint grid hairlines.
  - **Graphic-Novel Daylight Paper (`#F4F7FB` & `#FFFFFF`):** Bright, parent- and teacher-friendly reading chapters framed with crisp 2px ink borders (`#102132`) and tactile graphic-novel offset panel shadows (`4px 4px 0 #102132`).
  - **Electric Cobalt (`#0B6BCB` / `#3898FF`) & Championship Flame (`#F25C19` / `#FFB703`):** High-contrast robot-sports energy directly drawn from Patch's metallic blue armor and Milo's warm workshop plaid.
  - **Typography:**
    - **Display / Jumbotron:** `Barlow Condensed` (700/800 + 800 Italic) for athletic graphic-novel chapter & arena titles.
    - **Reading Body:** `Plus Jakarta Sans` (400/500/600/700) for clear, parent-trustworthy readability.
    - **Telemetry & STEM Specs:** `JetBrains Mono` (600/700 uppercase) for match tags, round numbers, and blueprint callouts.

---

## 2. Preserved Content, Assets & Integrations Checklist

- **Configuration (`config.js`):** Preserved 100% untouched (`amazonPaperbackUrl`, `amazonKindleUrl`, `pageclipKey: "jLoMRjA5NPiFowjvqPvrXEUGdeQmrTWJ"`, `pageclipFormName`, `freebiePdfUrl: "assets/patch-milo-activity-pack.pdf"`).
- **Dynamic Amazon CTAs (`app.js` + `index.html`):**
  - `#amazon-paperback-cta` (defaults to `#free-pack` / *"Coming Soon on Amazon (Paperback & Kindle)"*, auto-switches to *"Buy Paperback on Amazon"* when `amazonPaperbackUrl` is set).
  - `#amazon-kindle-cta` (`hidden` by default, auto-reveals *"Get Kindle eBook"* when `amazonKindleUrl` is set).
- **Pageclip Free Activity Pack Flow (`#free-pack`):**
  - `#freebie-form` POSTing `email`, `source: "bramholloway"`, and `book: "Patch Enters the Ring!"` to `https://send.pageclip.co/<pageclipKey>`.
  - `#email-input`, `#submit-btn` (*"Unlock Free PDF"*), `#form-status`, and `#download-box` unlocking `#download-pdf-link` (`assets/patch-milo-activity-pack.pdf`).
- **Simple Analytics:** `<script async src="https://scripts.simpleanalyticscdn.com/latest.js"></script>` + `<noscript>` pixel preserved verbatim.
- **Real Artwork Assets (`assets/`):**
  - `assets/cover-book01.webp` (760×1216)
  - `assets/preview-01.webp`, `assets/preview-02.webp`, `assets/preview-03.webp` (800×600)
  - `assets/patch-milo-activity-pack.pdf`
- **Hosting Compatibility:** Relative asset paths (`assets/...`) preserved so GitHub Pages works cleanly with or without a future `CNAME`.

---

## 3. Section Flow

1. **Arena Scoreboard Ticker & Sticky Navigation** (Patch bot emblem, wordmark, anchor links, mobile drawer, quick Free Pack / Amazon CTA).
2. **Arena Spotlight Hero (`#book`)** (3D Trade-Paperback stage showcasing `cover-book01.webp`, series badge, *"Patch Enters the Ring!"*, *"Small robot. Big bounce."*, story lead, Paperback/Kindle/Activity Pack CTAs, 4-cell telemetry highlights).
3. **Peek Inside Graphic-Novel Gallery (`#preview`)** (scene filter chips, 3 comic-bordered B&W illustration cards for *Meet Patch*, *Workshop Training*, and *Step. Duck. Bounce. TAP!*, plus click-to-zoom lightbox with keyboard navigation).
4. **Tale of the Tape & STEM Blueprint Band (`#specs`)** (underdog matchup scoreboard *Patch vs. Boomhammer* alongside parent/educator chapter-book specs).
5. **Free Printable Ring-Bot Activity Pack (`#free-pack`)** (3-page US Letter contents breakdown + preserved Pageclip unlock form & instant PDF download box).
6. **About Bram Holloway & Book 2 Arena Teaser (`#about`)** + **Championship Closing Footer**.
