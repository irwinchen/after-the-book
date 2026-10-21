# After the Book: Product Requirements Document

## Project Overview

**Title:** After the Book: AI and the Post-Literate Future  
**Author:** Irwin Chen  
**Format:** Interactive web publication  
**Framework:** Astro with MDX  
**Hosting:** AWS Amplify  

### Vision

A web-native "book" that asks how literate we ever were, and what happens now that text has outrun human attention — published in a form that interrogates what a book can be in the post-literate era. The work combines longform essays with interactive visualizations, offering multiple navigation modes that let readers move through the material chronologically, associatively, or linearly.

### Core Thesis

Deep literacy has always belonged to a small clerisy inside an oral majority. AI is becoming a clerisy of machines. The question is what happens to the rest of us as we become lay literates again, and what new orality grows from that.

The book follows one arc: **scarcity → abundance → saturation → super-saturation**, then what comes after. The thesis is still evolving. The current outline lives in [`docs/outline.md`](outline.md).

---

## Goals

### Primary Goals

1. **Publish the work** — Eight sections (Introduction + Parts I–VII), 29 chapters, with prose, margin notes, and embedded interactives
2. **Multiple navigation modes** — Timeline (chronological), Graph (associative), Linear (traditional)
3. **Interactive figures** — The Timeline of Human Communication as the primary visualization; additional simulations for feedback loops, learning levels, etc.
4. **Responsive reading experience** — Desktop with margin notes, mobile with inline expandable notes
5. **Dark mode** — System preference detection with manual toggle

### Stretch Goals

1. **Membership/subscriptions** via Memberstack
2. **Gated content** for subscribers
3. **Comments** in margin notes (per-paragraph discussion)
4. **Reading progress** persistence
5. **Search** across all content

---

## Information Architecture

### Site Map

```
/                           → Landing page with 3D graph as hero
/timeline                   → Timeline navigation view
/graph                      → 2D graph fallback / alternative
/read                       → Linear table of contents
/listen                     → Podcast subscription page
/about                      → About the project/author
/[chapter-slug]             → Individual chapter pages
/podcast.xml                → Podcast RSS feed
```

### Content Structure

**Chapter length target:** 1,500-2,500 words (~10-18 min audio)

**Total estimated length:** 45,000-70,000 words across 29 chapters

Full outline with chapter bullets: [`docs/outline.md`](outline.md). Sections are H2, chapters are H3.

```
Introduction: How Literate Were We?
  - Reading in a Distraction War Zone
  - The Question Behind "Post-Literate"

Part I: Oral by Default
  - Every Baby Is Oral
  - What Orality Is
  - A Brilliant Narrowing
  - Unbundling Literacy

Part II: Scarcity
  - Counting and Reciting: Sumer, Babylon, Egypt
  - Mapping Literacy
  - Ten Percent: Greece and Rome
  - Scripts and States: China and Japan
  - The Burning of the Maya Books

Part III: Abundance
  - The Chained Book
  - Lay Literacy
  - The Press Lets Loose

Part IV: Saturation
  - Coleridge's Clerisy
  - Learning to Play the Language Instrument
  - Brain Fag

Part V: The Great Divide
  - The Carothers–McLuhan Chain
  - Luria in Uzbekistan
  - What Schooling Does
  - The Voice Comes Back

Part VI: Super-Saturation
  - Time Enough at Last
  - The Library of Babel
  - The Ratio of Record to Attention
  - Machines Reading for Us

Part VII: After the Book
  - What Didn't Die
  - Synthetic Orality
  - The New Lay Literacy
  - The Shakespeares of Minecraft
```

**Frontmatter `part` values:** 0 = Introduction, 1–7 = Parts I–VII.

---

## Technical Architecture

### Stack

| Layer | Technology |
|-------|------------|
| Framework | Astro 4.x |
| Content | MDX with Content Collections |
| Styling | CSS (custom, from existing template) |
| Fonts | Alegreya, Alegreya Sans (Google Fonts) |
| Timeline | React component (existing, to integrate) |
| 3D Graph | Three.js (react-three-fiber optional) |
| 2D Graph | D3.js or Canvas |
| Version Control | GitHub |
| Build/Deploy | AWS Amplify |
| Analytics | Umami (self-hosted on Vercel) |
| Sponsorship | Patreon |

### Project Structure

```
after-the-book/
├── src/
│   ├── layouts/
│   │   ├── Base.astro              # HTML shell, meta, fonts
│   │   └── Chapter.astro           # Chapter page layout
│   ├── components/
│   │   ├── Header.astro            # Site header/nav
│   │   ├── Footer.astro            # Site footer
│   │   ├── ThemeToggle.astro       # Dark mode toggle
│   │   ├── MarginNote.astro        # Sidenote component
│   │   ├── Figure.astro            # Image/video wrapper
│   │   ├── Pullquote.astro         # Pullquote component
│   │   ├── Blockquote.astro        # Blockquote with attribution
│   │   ├── Timeline/               # Timeline visualization
│   │   │   ├── Timeline.tsx        # Main React component
│   │   │   └── types.ts            # TypeScript interfaces
│   │   ├── GraphNav/               # Graph navigation
│   │   │   ├── GraphNav2D.tsx      # D3/Canvas 2D fallback
│   │   │   ├── GraphNav3D.tsx      # Three.js 3D experience
│   │   │   ├── GraphScene.tsx      # Three.js scene setup
│   │   │   ├── GraphNode.tsx       # Individual node component
│   │   │   ├── GraphLandmark.tsx   # Part landmark beacons
│   │   │   ├── CameraControls.tsx  # Orbit/fly mode controls
│   │   │   ├── types.ts
│   │   │   └── useGraphLayout.ts   # Force-directed positioning
│   │   └── Interactive/            # Future interactive simulations
│   │       └── FeedbackLoop.tsx
│   ├── content/
│   │   ├── chapters/
│   │   │   ├── introduction.mdx
│   │   │   ├── oral-creatures.mdx
│   │   │   └── ...
│   │   └── config.ts               # Content collection schema
│   ├── data/
│   │   ├── timeline.json           # Timeline milestone data
│   │   ├── graph.json              # Node/edge relationships
│   │   └── navigation.json         # Chapter ordering/metadata
│   ├── pages/
│   │   ├── index.astro             # Landing with Timeline
│   │   ├── graph.astro             # Graph navigation
│   │   ├── about.astro             # About page
│   │   ├── read.astro              # Table of contents
│   │   └── [...slug].astro         # Dynamic chapter routes
│   ├── styles/
│   │   ├── global.css              # Base styles, variables
│   │   ├── typography.css          # Type scale, rhythm
│   │   ├── layout.css              # Grid system
│   │   ├── components.css          # Component-specific
│   │   └── dark-mode.css           # Dark theme overrides
│   └── utils/
│       ├── buildGraph.ts           # Generate graph from content
│       └── getChapterNav.ts        # Prev/next chapter helpers
├── public/
│   ├── images/
│   ├── fonts/                      # If self-hosting
│   └── favicon.svg
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

### No Database Required

All content is static:
- Chapters are MDX files compiled at build time
- Timeline data is JSON
- Graph structure derived from content links at build time
- Dark mode preference uses localStorage
- No user accounts in v1 (Memberstack added later if needed)

---

## Core Components

### 1. Chapter Layout

The reading experience. Based on existing HTML template with Van de Graaf proportions.

**Features:**
- 9-column grid with text in center, margin notes on right
- Responsive: margin notes collapse to inline on mobile
- Golden ratio typography scale
- Dark mode support
- Previous/next chapter navigation
- Progress indicator (stretch)

**Frontmatter schema:**
```yaml
title: string
slug: string
part: 1 | 2 | 3 | 4
order: number
description: string
date: string (ISO)
tags: string[]
related: string[]  # slugs for graph connections
draft: boolean
```

### 2. MarginNote Component

Tufte-style sidenotes aligned with anchor text.

**Desktop behavior:**
- Positioned absolutely in margin column
- Aligned vertically with anchor span
- Truncated to 3 lines by default
- Expands on hover with smooth animation
- Bidirectional highlighting (hover note ↔ highlight anchor)

**Mobile behavior:**
- Anchor shows ※ indicator
- Tap to expand inline below anchor
- Tap elsewhere to collapse

**Usage in MDX:**
```mdx
For 200,000 years, our cognition evolved for face-to-face communication.
<MarginNote id="1">
Research on Dunbar's number suggests our brains are optimized for 
about 150 stable relationships.
</MarginNote>
```

### 3. Timeline Component

The primary navigation visualization and opening figure.

**Existing:** React + TypeScript + Vite app (to be integrated as Astro island)

**Required features:**
- Zoomable/pannable timeline from 200,000 years ago to present
- Logarithmic or segmented scale (recent history expanded)
- Milestone markers with labels
- Era bands (Primary Orality, Literacy, Secondary Orality, Synthetic Orality)
- Click milestone → navigate to relevant chapter
- Responsive (works on mobile with touch gestures)

**Data structure (timeline.json):**
```json
{
  "eras": [
    {
      "id": "primary-orality",
      "label": "Primary Orality",
      "start": -200000,
      "end": -3200,
      "color": "#E53E33"
    }
  ],
  "milestones": [
    {
      "id": "human-speech",
      "date": -100000,
      "label": "Human speech emerges",
      "description": "Anatomically modern humans develop spoken language",
      "chapter": "every-baby-is-oral"
    }
  ]
}
```

### 4. GraphNav Component

Associative navigation showing connections between concepts. Offered in both 2D and 3D views.

#### 2D View (Default fallback)

- Force-directed graph layout
- Nodes = chapters/concepts
- Edges = explicit `related` links + extracted references
- Node size by connection count
- Cluster by Part (color-coded)
- Click node → navigate to chapter
- Hover → highlight connected nodes
- Zoom/pan support

#### 3D View (Hero experience)

Text and nodes floating in navigable 3D space — typography as interface, information as environment.

**Visual design:**
- Nodes as floating text labels (billboarded to face camera, not extruded 3D type)
- Node size/brightness by connection count or importance
- Edges as thin lines or subtle curves connecting nodes
- Eight distinct clusters, one per section (Introduction + Parts I–VII), spatially separated
- Landmark "pillars" or glowing markers for each Part — visible from anywhere as orientation points
- Fog/atmosphere for depth — distant nodes fade
- Subtle particle field or grid for spatial grounding
- Color palette: dark background, nodes in accent colors (#E53E33, #3B6DB4, #549E44, #F3EFE1)

**Layout:**
- 3D force-directed algorithm positions nodes
- Sections cluster along the arc (scarcity → abundance → saturation → super-saturation) or in vertical layers
- Manual override for key nodes if needed
- Introduction node prominent/central as entry point

**Navigation modes:**

| Mode | Controls | Use case |
|------|----------|----------|
| Orbit | Click-drag to rotate, scroll to zoom | Survey the whole structure |
| Fly | Arrow keys/WASD to move, mouse to look | Explore inside the space |

- Tab to switch modes
- R to reset view
- Visible mode indicator in corner

**Interaction:**
- Hover (orbit) or approach (fly) → node highlights, shows preview panel
- Click or Enter → navigate to chapter
- Connected nodes glow when one is selected
- Breadcrumb trail shows path through space (faint line of where you've been)

**Landmarks:**
- Each Part has a visible landmark (glowing beacon, vertical pillar, or distinct shape)
- Landmarks visible from anywhere for orientation
- Fly toward landmark to reach that section
- Landmark labels always readable

**Entry experience:**
- Landing page: camera starts zoomed out, entire structure visible as constellation
- "Enter" or scroll → camera dives toward Introduction node
- User is now in the space, can explore

**Technical:**
- Three.js for rendering
- three-forcegraph or custom force simulation
- Instanced meshes for performance at scale
- LOD for distant nodes
- WebGL (WebGPU future option)
- Responsive: works on desktop, graceful fallback on mobile (2D or simplified 3D with touch orbit)

**Accessibility:**
- 2D view as accessible alternative
- Keyboard navigation in both modes
- Reduce motion preference → falls back to 2D or static 3D
- Screen reader: list-based navigation alternative

**Build process:**
- At build time, parse all MDX files
- Extract `related` frontmatter
- Generate graph.json with node positions (or compute at runtime)

### 5. Figure Component

Wrapper for images, videos, and interactive embeds.

**Features:**
- Responsive sizing (full-width on mobile, constrained on desktop)
- Optional caption
- Lightbox on click (images)
- Lazy loading
- Support for interactive React components

**Usage:**
```mdx
<Figure caption="Medieval manuscripts demonstrate the Van de Graaf canon.">
  <img src="/images/manuscript.jpg" alt="Medieval manuscript" />
</Figure>

<Figure caption="Interactive: Nested feedback loops">
  <FeedbackLoopSimulation client:visible />
</Figure>
```

---

## Pages

### Landing Page (/)

- Hero: 3D graph visualization — the entire structure as navigable constellation
- Camera starts pulled back, whole structure visible
- "Enter" → camera dives into the space toward Introduction
- Alternative entry points: "Start Reading" (linear), "Timeline" (chronological), "Explore in 2D"
- Brief intro text overlaid or below
- Works without WebGL: falls back to 2D graph or Timeline

### Timeline Page (/timeline)

- Interactive Timeline of Human Communication
- Chronological navigation from 200,000 years ago to present
- Click milestone → navigate to relevant chapter
- Alternative entry point for those who prefer linear time

### Graph Page (/graph)

- 2D graph visualization (accessible fallback)
- Same data as 3D, flattened
- Option to "Enter 3D view" if WebGL supported
- Full keyboard navigation

### Read Page (/read)

- Traditional table of contents
- Organized by Part
- Chapter titles with brief descriptions
- Reading progress indicators (stretch)

### Chapter Pages (/[slug])

- Full chapter layout with margin notes
- Chapter header: title, part indicator, reading time
- Chapter content (MDX rendered)
- Previous/next navigation
- "Related" links at bottom (derived from graph)

### About Page (/about)

- About the project
- About the author
- Acknowledgments
- How to cite

---

## Design System

### Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| Body | Alegreya | clamp(16px, 1.125rem + 0.25vw, 20px) | 400 |
| H1 | Alegreya | clamp(28px, 2rem + 1vw, 48px) | 500 |
| H2 | Alegreya | clamp(22px, 1.5rem + 0.5vw, 32px) | 500 |
| Margin notes | Alegreya Sans | clamp(11px, 0.7rem + 0.1vw, 13px) | 400 |
| Metadata | Alegreya Sans | clamp(14px, 0.875rem, 16px) | 400 |
| Captions | Alegreya Sans | clamp(13px, 0.8rem, 15px) | 400 |

### Colors

**Light mode:**
- Background: #F3EFE1
- Text: #2C2C2C
- Text secondary: #666
- Accent: #E53E33
- Secondary accents: #3B6DB4, #549E44

**Dark mode:**
- Background: #1a1a1a
- Text: #e8e8e8
- Text secondary: #a0a0a0
- Accent: #ff6b5e

### Layout

- Max content width: 1440px
- Text column: 65ch
- Margin column: 150-200px
- Grid: 9-column Van de Graaf-derived proportions
- Minimum touch target: 44px

---

## Multi-Format Delivery

### Philosophy

A work about orality should be available orally. When readers "buy" this book, they get access to all formats — not sold separately. The reader chooses their mode: read, listen, watch.

### Audio (Priority 1)

**Format:** Author-read recordings of each chapter

**Production:**
- Record chapter-by-chapter
- Light editing for clarity (remove ums, long pauses)
- Normalize audio levels across chapters
- Export as MP3 (128-192kbps) and optional high-quality FLAC

**Hosting & Distribution:**
- Audio files: S3 bucket with CloudFront CDN
- Podcast feed: RSS 2.0 with iTunes/Spotify extensions
- Submit to directories: Apple Podcasts, Spotify, Overcast, Pocket Casts, etc.
- Alternative: Use Transistor (~$19/mo) to handle hosting + RSS + analytics + distribution

**Podcast structure:**
- Show title: "After the Book: AI and the Post-Literate Future"
- Episode = Chapter (e.g., "Chapter 1: Introduction")
- Episode duration: 10-18 minutes (short, commute-friendly)
- Episode description = Chapter summary/description
- Release schedule: TBD (all at once vs. weekly)
- Cover art: Book cover / project branding

**RSS feed requirements:**
- Valid podcast RSS 2.0 format
- iTunes namespace for Apple Podcasts
- Episode enclosures pointing to MP3 files
- Chapter images (optional, per-episode artwork)
- Show notes linking back to web chapter

**Self-hosted RSS option:**
- Generate podcast RSS at build time from chapter frontmatter
- Astro endpoint: `/podcast.xml` or `/feed/podcast.xml`
- Audio files served from S3/CloudFront
- Full control, no monthly fee, but no built-in analytics

**Web player features:**
- Embedded HTML5 audio player in each chapter
- Playback speed controls (0.75x, 1x, 1.25x, 1.5x, 2x)
- Progress persistence (localStorage)
- Chapter markers (if multiple sections within episode)
- Download option

**Podcast subscription:**
- Prominent "Subscribe" button on site with links to:
  - Apple Podcasts
  - Spotify
  - Overcast
  - Pocket Casts
  - RSS feed (for other apps)
- Subscribe modal or dedicated /listen page with all options

**Component:**
```mdx
<AudioPlayer 
  src="/audio/introduction.mp3" 
  duration="12:34"
  downloadable={true}
/>
```

### Video (Priority 2)

**Format:** Author presenting, voiceover with visuals, or hybrid

**Options by chapter type:**
- Conceptual chapters: Author on camera explaining ideas
- Technical chapters: Screen capture of interactive figures with voiceover
- Synthesis chapters: Mix of both

**Hosting:**
- YouTube (unlisted or public) — handles bandwidth, provides captions
- Embed in chapter pages
- Consider Vimeo for ad-free experience if gated

**Component:**
```mdx
<VideoEmbed 
  src="https://youtube.com/embed/..." 
  title="Introduction"
/>
```

### ePub / PDF (Priority 3)

**ePub generation:**
- Build step using Pandoc or similar
- MDX → Markdown → ePub pipeline
- Margin notes become endnotes (grouped by chapter)
- Figures included as static images
- Cover image, metadata, table of contents

**PDF generation:**
- Print-optimized stylesheet
- Proper page breaks, widows/orphans control
- Could use WeasyPrint or similar

**Delivery:**
- Download links on /about or dedicated /download page
- Regenerated on each build (always current)

### Chapter Page Experience

Each chapter offers format options:

```
┌─────────────────────────────────────────┐
│  Introduction                           │
│  Part I · 8 min read                    │
│                                         │
│  [▶ Listen] [📺 Watch] [↓ Download]     │
│                                         │
│  ─────────────────────────────────────  │
│                                         │
│  We are oral creatures by nature...     │
└─────────────────────────────────────────┘
```

Or: persistent audio player at top for listen-along reading.

### Gating (Stretch)

If Memberstack is implemented:
- Read: Free (all chapters)
- Listen: Free preview (first 2 min), full audio for members
- Watch: Members only
- Download (ePub/PDF/MP3): Members only

### Technical Requirements

**New components:**
- `AudioPlayer.astro` — Custom HTML5 audio player
- `VideoEmbed.astro` — YouTube/Vimeo wrapper
- `FormatSwitcher.astro` — Read/Listen/Watch toggle
- `PodcastSubscribe.astro` — Subscribe button with app links

**New pages:**
- `/listen` — Podcast info and subscription links
- `/podcast.xml` — RSS feed endpoint (Astro API route)

**New build steps:**
- Podcast RSS generation from chapter frontmatter
- ePub generation in CI/CD
- PDF generation (optional)
- Audio file optimization (if not pre-optimized)

**New infrastructure:**
- S3 bucket for audio files
- CloudFront distribution for CDN
- IAM policies for secure access
- Podcast directory submissions (Apple, Spotify, etc.)

**Frontmatter additions:**
```yaml
audio: 
  src: /audio/introduction.mp3
  duration: "12:34"
video:
  youtube: "dQw4w9WgXcQ"
  # or vimeo: "123456789"
```

---

## Development Phases

### Phase 1: Foundation (Week 1-2)

- [ ] Initialize Astro project with TypeScript
- [ ] Port CSS from existing template
- [ ] Create Base layout with theme toggle
- [ ] Create Chapter layout
- [ ] Build MarginNote component
- [ ] Build Figure, Pullquote, Blockquote components
- [ ] Set up content collection with schema
- [ ] Create one sample chapter (Introduction)
- [ ] Deploy to AWS Amplify

### Phase 2: Navigation (Week 3-6)

- [ ] Integrate existing Timeline component as Astro island
- [ ] Create /timeline page
- [ ] Add chapter linking to Timeline milestones
- [ ] Build GraphNav2D component (D3/Canvas fallback)
- [ ] Build GraphNav3D component (Three.js)
  - [ ] Scene setup, lighting, fog
  - [ ] Node rendering with billboarded text
  - [ ] Edge rendering
  - [ ] Landmark beacons for each section (Introduction + Parts I–VII)
  - [ ] Orbit controls
  - [ ] Fly-through controls
  - [ ] Mode switching (Tab)
  - [ ] Node hover/click interaction
  - [ ] Camera dive animation for entry
- [ ] Create build script to generate graph.json
- [ ] Build /read table of contents page
- [ ] Build /graph page (2D fallback)
- [ ] Add previous/next chapter navigation
- [ ] Create landing page with 3D hero
- [ ] WebGL detection and graceful fallback

### Phase 3: Content (Week 7-12)

- [ ] Write Introduction (2 chapters)
- [ ] Write Part I: Oral by Default (4 chapters)
- [ ] Write Part II: Scarcity (5 chapters)
- [ ] Write Part III: Abundance (3 chapters)
- [ ] Write Part IV: Saturation (3 chapters)
- [ ] Write Part V: The Great Divide (4 chapters)
- [ ] Write Part VI: Super-Saturation (4 chapters)
- [ ] Write Part VII: After the Book (4 chapters)
- [ ] Create/commission figures and images
- [ ] Build additional interactive simulations

### Phase 4: Audio Integration (Week 13-16)

- [ ] Set up S3 bucket + CloudFront for audio hosting
- [ ] Build AudioPlayer component
- [ ] Build PodcastSubscribe component
- [ ] Create /listen page
- [ ] Build podcast RSS feed endpoint (/podcast.xml)
- [ ] Record Introduction chapter (pilot)
- [ ] Test player + RSS feed validation
- [ ] Submit to Apple Podcasts, Spotify
- [ ] Record Part I chapters
- [ ] Continue recording Parts II–VII (ongoing)

### Phase 5: Polish (Week 17-18)

- [ ] Performance optimization (lazy loading, code splitting)
- [ ] SEO (meta tags, Open Graph, structured data)
- [ ] Accessibility audit (including audio player)
- [ ] Cross-browser testing
- [ ] Mobile testing
- [ ] Analytics integration

### Phase 6: Stretch Goals (Future)

- [ ] Video recordings of chapters
- [ ] VideoEmbed component
- [ ] ePub generation pipeline
- [ ] PDF generation pipeline
- [ ] Memberstack integration
- [ ] Gated content (audio/video/downloads for members)
- [ ] Comments system
- [ ] Search
- [ ] Reading progress persistence
- [ ] RSS feed (articles + podcast)
- [ ] Print stylesheet

---

## AWS Amplify Configuration

### Build Settings (amplify.yml)

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

### Environment Variables

```
PUBLIC_SITE_URL=https://afterthebook.com
```

### Custom Domain

- Configure custom domain in Amplify console
- SSL certificate automatic with Amplify

---

## GitHub & Version Control

### Repository

**Repo:** `github.com/irwinchen/after-the-book` (or similar)

**What's public:**
- Astro site source code
- MDX chapter files
- Timeline and graph data
- CSS, components, layouts
- Build scripts

**What's private (optional):**
- Draft branches with unpublished chapters
- Obsidian vault (separate repo or not synced)
- Audio source files (large, hosted on S3)

**Branch strategy:**
- `main` — Production, auto-deploys to Amplify
- `draft` — Work in progress, unpublished chapters
- Feature branches as needed

### Patreon

Membership platform for reader support, accountability, and private podcast feeds.

**Tiers:**

| Tier | Price | Perks |
|------|-------|-------|
| Reader | $5/mo | Early access to chapters, behind-the-scenes posts |
| Supporter | $10/mo | Audio downloads, private podcast feed |
| Patron | $25/mo | Name in acknowledgments, quarterly updates |

**Benefits:**
- Built-in private podcast feeds (patrons get unique RSS URL)
- Discovery — people browse Patreon for creators
- Handles billing, subscriber management
- Accountability — patrons are waiting for the next chapter

**Platform fee:** 8-12% (includes payment processing)

**Integration with site:**
- "Support on Patreon" links throughout
- No auth or gating on main site — all content public
- Patreon is for early access, extras, and supporting the work

**Content strategy:**
- New chapters post to Patreon first (1-2 weeks early)
- Public site gets chapters on delay
- Audio available on Patreon immediately, public podcast delayed or partial
- Behind-the-scenes: research notes, process posts, vault exports

---

## Analytics

### Umami (Self-hosted)

Privacy-focused, open source, GDPR-compliant, no cookies, no consent banners needed. Free when self-hosted.

**Deployment:** Vercel + Neon Postgres (free tier)

**Setup:**
1. Fork `github.com/umami-software/umami`
2. Deploy to Vercel (connect repo, auto-detects)
3. Add Neon Postgres database (free tier)
4. Set environment variables:
   - `DATABASE_URL` — Postgres connection string
   - `HASH_SALT` — Random string for hashing
5. Add website in Umami dashboard, get tracking script

**Implementation in `Base.astro`:**
```html
<script defer src="https://your-umami.vercel.app/script.js" data-website-id="your-website-id"></script>
```

**Metrics provided:**
- Page views, unique visitors
- Referral sources
- Countries, devices, browsers
- Custom events

**Custom events to track:**
```javascript
// Audio play
umami.track('audio-play', { chapter: 'introduction' });

// Navigation mode
umami.track('navigation-mode', { mode: '3D' });

// Sponsor click
umami.track('sponsor-click');
```

**Maintenance:**
- Minimal — pull upstream updates every few months
- Database cleanup rarely needed at low-medium traffic

**Cost:** $0 (Vercel + Neon free tiers)

---

## Open Questions

1. **Timeline integration:** Port existing Vite/React app or rebuild?
   - Recommendation: Use as Astro island with `client:load`

2. **3D library approach:** Raw Three.js vs react-three-fiber?
   - Recommendation: react-three-fiber for React ecosystem consistency

3. **3D text rendering:** Billboarded sprites vs SDF text vs HTML overlays?
   - Recommendation: Start with HTML/CSS overlays via drei's Html component, reassess if performance issues

4. **Graph layout:** Runtime force simulation vs pre-computed positions?
   - Recommendation: Pre-compute at build time, save in graph.json

5. **Chapter URL structure:** `/[slug]` vs `/read/[slug]`?
   - Recommendation: Simple `/[slug]` for clean URLs

6. **Image hosting:** In repo vs external CDN?
   - Recommendation: Start in repo, move to CDN if needed

---

## Success Criteria

1. **Functional:** All navigation modes work (3D Graph, 2D Graph, Timeline, Linear)
2. **Immersive:** 3D graph feels like an information landscape — explorable, spatial, textual
3. **Readable:** Chapter layout matches quality of existing template
4. **Listenable:** Audio player works smoothly, podcast feed validates, all chapters have recordings
5. **Responsive:** Full functionality on desktop, graceful fallback on mobile
6. **Performant:** Lighthouse score > 90 (excluding 3D page which may be lower)
7. **Accessible:** 2D fallback works, keyboard navigation throughout, reduce-motion respected
8. **Complete:** All eight sections published with margin notes, figures, and audio

---

## References

- Existing post template: HTML/CSS/JS (uploaded)
- Existing timeline app: React/TypeScript/Vite at `/Users/irwinchen/Documents/timeline/timeline-app`
- Obsidian vault: `/Users/irwinchen/vaults/Orality`
- MOCs: Book structure and chapter outlines in vault

---

## Appendix: Previous Thesis and Outline (pre Oct 2026)

Replaced on 2026-10-21 by the outline in [`docs/outline.md`](outline.md). Kept here for reference. Parts of it, especially the collapse of critical distance, carry into the "Synthetic Orality" chapter.

**Previous core thesis:**

For two hundred thousand years, the human brain was shaped by speech—by the give-and-take of face-to-face conversation. Then writing made language visible, enabling the slow, solitary work of abstraction and higher-order thought. AI chatbots exploit the oral mind. They let us converse with civilization's written knowledge, collapsing the critical distance that reading once provided.

**Previous structure (four parts, ~20 chapters):**

```
Part I: Orality in the Brain
  - Introduction
  - Oral Creatures
  - Defining Features of Orality
  - The Literate Transformation
  - The Persistence of Orality

Part II: The Cybernetic Human
  - Cybernetics: Communication and Control
  - Surveillance Capitalism as Cybernetics
  - Nested Feedback Loops
  - Ludic Loops and the Deconstruction of Narrative
  - The Technological Double Bind

Part III: The AI Transformation
  - Secondary Orality and Training Data
  - Synthetic Orality
  - The Collapse of Critical Distance
  - Tacit Knowledge and Embodiment
  - The Post-Literate Transition

Part IV: The Choice Ahead
  - Bateson's Learning Levels
  - Second-Order Solutions
  - What to Preserve, What to Enhance
  - A New Synthesis
```
