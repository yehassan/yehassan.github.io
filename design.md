# Design Doc — yehassan.github.io Revamp

**Reference aesthetic:** [hiartem.com](https://hiartem.com) (One Page Love awarded: *Bold, Gradients, Skeuomorphism* — mesh gradients, Instrument Sans + Caveat type pairing, personality-first copy, stat rows, story-driven long scroll, big CTA footer).

**Goal:** Translate that personality-driven, teal/mesh-gradient, editorial one-pager aesthetic onto Yahia's existing sections and content. Not a 1:1 copy — same soul, different person.

---

## 1. What makes the reference work (the DNA to steal)

1. **Personality-first hero** — huge name, one witty honest line, three anchor-link pills ("Where I help / How I got here / Life off-screen"), location + availability microcopy above the name.
2. **Big type + handwritten annotations** — Instrument Sans for bold display/body, Caveat for rotated margin notes ("My cute bird") that add warmth and break the grid.
3. **Soft mesh gradients** — layered radial teal/turquoise/mint washes behind content, sections separated by tone shifts rather than hard card borders.
4. **Stats as first-class content** — a highlights row near the top ("$1.6M+ closed deals · 50 SaaS teams · 6 years") with punchy sub-captions. Numbers sell before narrative starts.
5. **Conversational, honest headings** — "Where I drive revenue", "How I found my way in", "What clients actually say". Never "About Me" energy.
6. **Story section, not bio section** — the personal story is told in titled beats (Origins / Going places / The turning point) with a callback closer ("Back then I waited for the connection. Now I create them.").
7. **One playful skeuomorphic interactive moment** — the 56K modem dial tied to the origin story.
8. **CTA-as-footer** — the page ends on a giant "Let's build something" + oversized "Say hi!" button, no traditional link-farm footer.

---

## 2. Design tokens

### Colors
Move from bright-blue/amber to a deep-teal/aqua system with a warm coral accent (keeps his old amber warmth, contrasts the teal like the reference's accents).

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F6FBF9` | Page background (warm mint-white) |
| `--ink` | `#08332F` | Primary text, borders (deep teal-black) |
| `--primary` | `#0E8F82` | Primary teal — links, filled CTAs, pills |
| `--aqua` | `#2DD4BF` | Gradient partner, hovers, highlights |
| `--mint` | `#DCF3EC` | Soft section backgrounds, chips |
| `--accent` | `#FF6A4D` | Coral — the ONE loud color: sticker tags, underlines, CV button, "Say hi" |
| `--secondary` | `#0B4A45` | Dark teal — CTA/footer background, headings on light |
| `--muted` | `#5C7A75` | Secondary text, captions |
| Status green | `#16A34A` | "Live" badge |
| Status slate | `#64748B` | "Sunset / Startup" badge |

### Typography
- **Display + body:** `Instrument Sans` (400/500/600/700) — Google Fonts.
- **Handwritten annotations:** `Caveat` (500/600) — rotated −2°, coral or teal, used sparingly (2–4 spots max).
- Keep `Inter` as fallback in the stack. Remove the dual Google Fonts `@import` + `<link>` duplication (link only).

**Type scale**
- Hero name: `clamp(3.25rem, 10vw, 7.5rem)`, weight 700, tracking `-0.03em`, `--ink`
- Section H2: `clamp(2rem, 4.5vw, 3.25rem)`, weight 700
- Card/beat H3: `1.375rem`, weight 600
- Body: `1.0625rem`, line-height 1.7, `--ink` at 90%
- Eyebrow labels: `0.75rem`, uppercase, tracking `0.14em`, `--primary`
- Caveat notes: `1.5rem`, rotate −2°

### Shape, shadow, motion
- **Radii:** pills `rounded-full` for buttons/tags; cards `rounded-3xl`.
- **Sticker treatment (sparingly — status badges, CV button, hero note):** `2px solid --ink` border + `4px 4px 0 --ink` hard offset shadow. This is the "bold/skeuo" spice, not the base style.
- **Base cards:** borderless on mesh backgrounds, or `1px --mint` border + soft shadow `0 20px 50px -24px rgba(8,51,47,.18)`.
- **Mesh gradient utility (`.mesh`):** layered radial-gradients — aqua top-left, mint center-right, paper base — replacing the current flat blue `hero-gradient`. Variants per section shift hue anchor.
- **Motion:** keep existing `.fade-in` IntersectionObserver pattern; add `transition-transform` hover-lift (`translateY(-4px)` + shadow grow) on cards/buttons. Marquee animation for stats row (pauses on hover, respects `prefers-reduced-motion`).

---

## 3. Section-by-section redesign

> Nav anchor ids stay identical (`hero, about, career, portfolio, contact`) so deep links don't break. Order: **hero → stats strip → career → portfolio → story (about) → connect CTA/footer.**
> Rationale: reference puts proof-of-work before life story; Yahia's strongest assets are the metrics.

### 3.1 Navigation
- Pill-style floating nav (max-w container, `rounded-full`, `--paper/80` + backdrop-blur, `2px --mint` border).
- Left: "Yahia Hassan" in 600 weight. Right: Work · Story · Projects · **Say hi!** (filled coral pill — the reference's mailto pill, here → `#contact`).
- Mobile: keep hamburger; restyle the sheet to match (paper bg, pill links).

### 3.2 Hero (`#hero`)
- **Top line (small, muted):** `Cairo · Dubai · Remote-friendly`
- **Name:** giant two-line Instrument Sans "Yahia Hassan".
- **Caveat annotation** near the name, rotated −2°: `"product manager, recovering founder"`
- **Tagline (decided):** "Product leader who turns messy sports data into platforms that print ARR — without pretending the users don't matter."
- **Three anchor pills** (outline style): `Where I ship` → `#career` · `What I've built` → `#portfolio` · `How I got here` → `#about`
- Keep hero photo `yahia-hassan-avatar-2027.jpg` — restyle from blue-gradient circle to a rounded-3xl framed card slightly rotated (2°) with sticker border, overlapping the mesh gradient. Caveat arrow note optional: `"that's me"`.
- Scroll cue: keep chevron, recolor `--primary`.

### 3.3 Stats strip (NEW — sits right under hero)
Full-width band (`--secondary` dark teal or mesh-dark) with 4 stats, marquee on mobile, grid on desktop:

| Stat | Caption |
|---|---|
| **$9M ARR** | analytics product powered by my platform |
| **50%** | faster sports-data generation |
| **100K+** | learners served in MENA |
| **$250K+** | GMV, bootstrapped from zero |

Style: stat number `2.5rem+` 700 in `--aqua`/white, caption `0.875rem` muted. This is the direct analogue of the reference's highlights row.

### 3.4 Career → "Where I ship impact" (`#career`)
- Eyebrow: `CAREER` · H2: **"Where I ship impact"** · sub: current sub-line rewritten looser: "A non-linear track through infrastructure, startups, and sports data — every stop taught me something I still use."
- Keep the 3 role cards (Hudl / WUZZUF / Controlcast) + logos + copy. Restyle: `--paper` cards on mint mesh, `rounded-3xl`, logo in a small sticker chip, skill pills become understated mint chips (no rainbow).
- Card headline punch-up (titles like "Own the full lifecycle" energy):
  - Hudl → **"Teaching machines to watch football"**
  - WUZZUF → **"Shipping a learning marketplace for MENA"**
  - Controlcast → **"The founder scar — 0 to 1, bootstrapped"**
  (Company, role, dates stay as structured sub-lines so recruiters still get the facts.)

### 3.5 Portfolio → "Things I've built" (`#portfolio`)
- Eyebrow: `PORTFOLIO` · H2: **"Things I've built"** · sub: "Products that made money, moved markets, or taught me an expensive lesson."
- **Metric-first cards:** metric as the visual hero (giant `$9M ARR` in Instrument Sans 700, aqua on dark or ink on mint), project name second, description third. Existing card images (`hudlsbradar.png` etc.) become top banners with a slight duotone/mint overlay so they sit in the palette.
- Status badges as stickers: `LIVE` (green sticker) / `ACQUIRED-LEARNINGS` or `SUNSET` (slate) for Controlcast — honest-sunset framing instead of neutral "Startup".

### 3.6 About (`#about`) — restyled, single bio *(user decision: skip story-beats treatment)*
- Eyebrow: `STORY` · H2: **"How I got here"**.
- Keep `myjourney.png` as a full-width visual anchor with a Caveat caption: `"the scenic route"`.
- Keep the existing single bio paragraph, restyled large and readable (1.25rem, relaxed line-height) on a mint mesh background.
- Closing idea as a Caveat pull-quote: `"the best products emerge from truly understanding users and business realities"`

### 3.7 Contact → "Let's build something" (`#contact`) — CTA-footer hybrid
- Full-bleed `--secondary` (deep teal) mesh-dark section, giant H2 **"Let's build something."** in white, oversized coral **"Say hi on LinkedIn"** pill button (existing bit.ly link).
- Substack: replace the raw iframe embed with a clean "Stay updated" mini-card (mint on dark) linking out + small embed — *keep the iframe as fallback since it's the only subscribe surface.*
- Microcopy: "Always open to product management, innovation, and unlikely ideas." *(User decision: LinkedIn only, no email — CTA links to existing bit.ly.)*
- **Footer** collapses into this section: small bottom row with "© 2026 Yahia Hassan" + nav links + "Built with too many iterations" Caveat note.

### 3.8 Floating CV button
Keep, restyle as coral sticker pill (`2px ink border + offset shadow`), still opens the PDF. Sits well against teal sections.

### 3.9 Optional / future (do NOT build in v1)
- **Skeuomorphic interactive moment** (the modem-dial analogue): a draggable "data-gen speed" gauge showing before/after the 50% improvement — fun, on-brand for a data-platform PM. Phase 2.
- Testimonials slider (no quotes exist yet — collect 2–3 from LinkedIn colleagues first).
- "Life off-screen" photo section (reference has one; needs photos from user).

---

## 4. Content decisions (all resolved)

| Need | Decision |
|---|---|
| Hero location line | `Cairo · Dubai · Remote-friendly` |
| Hero tagline | "Product leader who turns messy sports data into platforms that print ARR — without pretending the users don't matter." |
| Caveat annotation | `"product manager, recovering founder"` (hero); `"the scenic route"` (about image) |
| About section | Skip story-beats; keep single bio paragraph, restyled |
| Contact CTA | LinkedIn only (bit.ly), no email |
| All other metrics/copy | ✅ exists in current components — reuse verbatim where not redrafted |

---

## 5. Implementation plan (for the build session)

**Stack unchanged:** React 18 + TS + Vite + Tailwind + shadcn/ui. Keep token names (`primary`, `secondary`, `accent`, `muted`…) so shadcn components keep working — only swap their HSL values.

1. `client/index.html` — fonts: Instrument Sans + Caveat (+ Inter fallback), dedupe the double font import; update `<title>`/meta description.
2. `client/src/index.css` — new token values; add `.mesh`, `.mesh-dark`, `.sticker`, `.hard-shadow`, `.marquee` utilities; keep `.fade-in`; add `prefers-reduced-motion` guards.
3. `tailwind.config.ts` — `fontFamily: { sans, display, hand }`.
4. `navigation.tsx` → pill nav. 5. `hero-section.tsx` → full rewrite (mesh, giant type, pills, photo card).
6. `stats-strip.tsx` (new) → register in `home.tsx`.
7. `career-section.tsx`, `portfolio-section.tsx` → restyle + heading/copy swaps, metric-first cards.
8. `about-section.tsx` → restyle only: mint mesh, Caveat caption + pull-quote (keep `id="about"`, single bio paragraph).
9. `contact-section.tsx` + `footer.tsx` → merge into CTA footer (keep `id="contact"`).
10. `floating-cv-button.tsx` → sticker restyle.
11. Cleanup pass: delete now-unused CSS (`.hero-gradient`, glass styles) — verify nothing references them.

**Acceptance checks:** responsive ≥320px (esp. the old 535px overflow case), nav anchors still land, Substack still renders, CV PDF opens, Lighthouse ≥90 perf/SEO, reduced-motion respected, `npm run build` clean, push to `main` auto-deploys via existing workflow.

**Out of scope:** server/ + legacy backend files (untouched), README rewrite (only after build).
