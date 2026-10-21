# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**After the Book: AI and the Post-Literate Future** — an interactive web publication asking how literate we ever were, and what happens now that text has outrun human attention. Built with Astro, featuring multiple navigation modes including a 3D graph visualization.

## Current Thesis and Outline

**The active outline is [`docs/outline.md`](docs/outline.md).** Read it before any content work. It replaces the four-part outline in older docs (archived at the bottom of the PRD).

**Thesis:** Deep literacy has always belonged to a small clerisy inside an oral majority. AI is becoming a clerisy of machines. The question is what happens to the rest of us as we become lay literates again, and what new orality grows from that.

**Arc:** scarcity → abundance → saturation → super-saturation, then what comes after.

**Structure:** 8 sections, 29 chapters. In outline docs, the book title is the only H1, sections are H2, chapters are H3.

| `part` | Section |
|--------|---------|
| 0 | Introduction: How Literate Were We? |
| 1 | Part I: Oral by Default |
| 2 | Part II: Scarcity |
| 3 | Part III: Abundance |
| 4 | Part IV: Saturation |
| 5 | Part V: The Great Divide |
| 6 | Part VI: Super-Saturation |
| 7 | Part VII: After the Book |

The thesis is still evolving. When it changes, update `docs/outline.md` first, then this section, the PRD, the work plan, and the vault setup doc.

**Local paths:**
- Astro project: `/Users/irwinchen/Documents/PostLiterate`
- Obsidian vault: `/Users/irwinchen/vaults/PostLiterate`

## Environment Setup

**Prerequisites:**
- Node.js 18+ (LTS recommended)
- npm 9+

**First-time setup:**
```bash
cd /Users/irwinchen/Documents/PostLiterate
npm install
```

**Development server (fixed port 4321):**
```bash
npm run dev      # Starts at http://localhost:4321
```

**Other commands:**
```bash
npm run build        # Build for production → ./dist/
npm run preview      # Preview production build at :4321
npm run check        # TypeScript type checking
npm run build:graph  # Regenerate graph.json from content
```

## Current State

The Astro project is now initialized with:

**Built:**
- Base project structure with MDX and React integrations
- Global styles ported from reference template (Van de Graaf grid, dark mode)
- Base.astro and Chapter.astro layouts
- MarginNote, Figure, Blockquote, Pullquote components
- Content collection for chapters with schema validation
- Sample Introduction chapter demonstrating all components (old thesis, now `draft: true`)
- Dynamic routing for chapters (`/[slug]`)

**Still planned:**
- React components for Timeline and 3D Graph navigation
- Audio player and podcast RSS feed
- Obsidian export script
- Graph data generation script

## Architecture Overview

**Key architectural patterns to follow when building:**

1. **Content as MDX**: Chapters are MDX files in `src/content/chapters/` with frontmatter for metadata
2. **Astro Islands**: React components (Timeline, GraphNav) use `client:visible` or `client:load` for hydration
3. **Graph Generation**: `scripts/build-graph.ts` parses chapter frontmatter `related` fields to generate `graph.json`
4. **Margin Notes System**: Port the positioning logic from `reference/script.js` — notes align with anchor text on desktop, collapse inline on mobile
5. **No Tailwind**: Custom CSS using Van de Graaf proportions (see `reference/styles.css`)

**Port from reference template:**
- `reference/styles.css` — CSS variables, 9-column grid, typography, dark mode
- `reference/script.js` — Margin note positioning, hover interactions, lightbox, theme toggle
- `reference/post_template.html` — Structure for Chapter.astro layout

## Tech Stack

- **Framework:** Astro 4.x with MDX
- **3D Graphics:** Three.js via react-three-fiber
- **2D Graphics:** D3.js or Canvas
- **Styling:** Custom CSS (no Tailwind), Van de Graaf grid system
- **Fonts:** Alegreya (serif), Alegreya Sans (sans-serif) via Google Fonts
- **Hosting:** AWS Amplify
- **Analytics:** Umami (self-hosted on Vercel, free)
- **Sponsorship:** Patreon
- **Audio:** Self-hosted on S3 + CloudFront, RSS podcast feed

## Design System

See `reference/styles.css` for complete implementation. Key patterns:

### CSS Variables

```css
/* Core proportions */
--phi: 1.618;                              /* Golden ratio */
--base-unit: clamp(16px, 2.5vw, 20px);
--line-height: calc(var(--base-unit) * var(--phi));
--page-width: min(100vw, 1440px);
--margin-unit: calc(var(--page-width) / 9); /* 9-column grid */

/* Light mode */
--background: #F3EFE1;
--text: #2C2C2C;
--text-secondary: #666;
--text-tertiary: #999;
--accent: #E53E33;
--bg-highlight: rgba(229, 62, 51, 0.05);   /* Note anchor background */
--bg-highlight-hover: rgba(229, 62, 51, 0.1);
--bg-highlight-active: rgba(229, 62, 51, 0.15);

/* Dark mode [data-theme="dark"] */
--background: #1a1a1a;
--text: #e8e8e8;
--accent: #ff6b5e;
```

### Typography

| Element | Font | Size Variable |
|---------|------|---------------|
| Body | Alegreya | `--text-base: clamp(16px, 1.125rem + 0.25vw, 20px)` |
| H1 | Alegreya | `--text-h1: clamp(28px, 2rem + 1vw, 48px)` |
| H2 | Alegreya | `--text-h2: clamp(22px, 1.5rem + 0.5vw, 32px)` |
| Margin notes | Alegreya Sans | `--text-margin: clamp(11px, 0.7rem + 0.1vw, 13px)` |
| Metadata | Alegreya Sans | `--text-meta: clamp(14px, 0.875rem, 16px)` |
| Captions | Alegreya Sans | `--text-caption: clamp(13px, 0.8rem, 15px)` |
| Tags | Alegreya Sans | `--text-tag: clamp(11px, 0.7rem, 13px)` |

### Grid Layout

Desktop uses a 4-column outer grid with nested 2-column content:

```css
/* Outer page grid */
grid-template-columns: minmax(60px, 2fr) minmax(500px, 5fr) minmax(200px, 2fr) minmax(60px, 2fr);

/* Inner main-column grid */
grid-template-columns: minmax(min-content, 65ch) minmax(150px, 200px);
```

Breakpoints:
- Desktop: > 1024px (full margin notes)
- Tablet: 641-1024px (narrower margins)
- Mobile: ≤ 640px (inline notes, single column)

### Interactions (from script.js)

**Margin Notes:**
- Desktop: Notes positioned absolutely via JS (`positionMarginNotes()`), aligned with anchor text
- Hover note → highlight anchor text (`.highlighted` class)
- Hover anchor → expand note (`.hovered` class)
- Notes truncated to 3 lines, expand on hover with fade gradient

**Mobile Notes:**
- Tap anchor → toggle `.active` class to show inline `.mobile-note`
- Tap elsewhere → close all notes
- Anchor shows ※ indicator via CSS `::after`

**Theme Toggle:**
- Stored in `localStorage.getItem('theme')`
- Applied via `data-theme` attribute on `<html>`

**Lightbox:**
- Click figure image → open lightbox overlay
- Escape key or click outside → close

### Style Rules

- Border radius: 2-4px max (`.tag`, `.figure-content`, `.margin-note`)
- No gradients except header/footer fade overlays
- Shadows only on hover states (margin notes, lightbox)
- Touch targets: 44px minimum (`--min-touch`)

## Content Schema

### Chapter Frontmatter

```yaml
---
title: string                    # Chapter title
slug: string                     # URL slug
part: 0-7                        # 0 = Introduction, 1-7 = Parts I-VII
order: number                    # Order within part
description: string              # Short description for meta/previews
tags: string[]                   # Topic tags
related: string[]                # Slugs of related chapters (for graph)
audio:
  src: string                    # Path to MP3
  duration: string               # "12:34" format
video:
  youtube: string                # YouTube video ID (optional)
draft: boolean                   # Exclude from build if true
---
```

### Chapter Length Target

- **1,500-2,500 words** per chapter
- **10-18 minutes** audio per episode
- 29 chapters total across 8 sections (see `docs/outline.md`)

## Component Patterns

### MarginNote

Desktop: Positioned in margin column, aligned with anchor text, truncated to 3 lines, expands on hover.

Mobile: Inline expandable, tap anchor (shows ※) to reveal note below.

```mdx
import MarginNote from '../../components/MarginNote.astro';

For 200,000 years, our cognition
<MarginNote id="1" note="The note content with optional [links](url).">
  evolved for face-to-face communication
</MarginNote>.
```

### Figure

```astro
<Figure caption="Description of the figure" alt="Alt text for accessibility">
  <img src="/images/example.jpg" />
</Figure>

<!-- For interactive components -->
<Figure caption="Interactive: Feedback loops">
  <FeedbackLoopSimulation client:visible />
</Figure>
```

### AudioPlayer

```astro
<AudioPlayer 
  src="/audio/introduction.mp3" 
  duration="12:34"
  title="Introduction"
/>
```

## 3D Graph (GraphNav3D)

### Visual Design

- Nodes: Billboarded text labels (not 3D extruded type)
- Edges: Thin lines connecting related nodes
- Landmarks: Glowing beacons for each section (Introduction + Parts I-VII) as orientation points
- Background: Dark with subtle fog for depth
- Colors: Nodes colored by Part using accent palette

### Navigation

| Mode | Controls |
|------|----------|
| Orbit | Click-drag rotate, scroll zoom |
| Fly | WASD/arrows move, mouse look |

- Tab: Switch modes
- R: Reset view
- Click/Enter: Open chapter
- Hover/approach: Preview panel

### Entry Animation

Camera starts pulled back showing entire constellation. On "Enter," camera dives toward Introduction node.

## Obsidian Integration

The author writes in an Obsidian vault. Export workflow:

1. Chapters live in vault at `03_Chapters/Part X/` (or `03_Chapters/Introduction/`)
2. Export script transforms:
   - `[[wikilinks]]` → standard markdown links
   - Margin note syntax → `<MarginNote>` components
   - Strips Obsidian-only frontmatter
3. Outputs to `src/content/chapters/`
4. Graph relationships extracted from `related` frontmatter

### Margin Note Syntax in Obsidian

```markdown
==anchor text==^[This is the margin note content.]
```

Transform script converts to:
```mdx
<MarginNote id="1">anchor text</MarginNote>
```

## Deployment

Automatic via AWS Amplify on push to `main`. Build output is `dist/`.

## Audio/Podcast

- Audio files: `/public/audio/[slug].mp3`
- Podcast RSS: Generated at `/podcast.xml` from chapter frontmatter
- Submitted to: Apple Podcasts, Spotify, Overcast, Pocket Casts

## Analytics

Using Umami (self-hosted on Vercel, privacy-focused, no cookies, GDPR-compliant).

**Implementation in `Base.astro`:**
```html
<script defer src="https://your-umami.vercel.app/script.js" data-website-id="your-website-id"></script>
```

**Custom events:**
```javascript
// Audio play
umami.track('audio-play', { chapter: slug });

// Navigation mode  
umami.track('navigation-mode', { mode: '3D' | 'Timeline' | 'Linear' });

// Sponsor click
umami.track('sponsor-click');
```

**Dashboard:** `https://your-umami.vercel.app`

## Patreon

Membership platform for reader support and private podcast feeds.

**Integration with site:**
- "Support on Patreon" links in header, footer, chapter pages
- No auth or gating on main site — all public content
- Patreon handles billing, subscriber management, private podcast RSS

**Tiers:** Configured in Patreon dashboard (Reader $5, Supporter $10, Patron $25)

## Key Files to Know

| File | Purpose |
|------|---------|
| `src/layouts/Chapter.astro` | Main reading experience layout |
| `src/components/MarginNote.astro` | Sidenote system |
| `src/components/GraphNav/GraphNav3D.tsx` | Three.js 3D graph |
| `src/content/config.ts` | Content collection schema |
| `src/data/graph.json` | Node/edge data for visualization |
| `src/pages/podcast.xml.ts` | RSS feed generation |
| `scripts/build-graph.ts` | Extracts relationships from content |

## Common Tasks

### Add a new chapter

1. Create `src/content/chapters/[slug].mdx`
2. Add frontmatter matching schema
3. Write content with `<MarginNote>` components
4. Add to `related` arrays of connected chapters
5. Run `npm run build:graph` to update graph
6. Record audio, place in `/public/audio/[slug].mp3`
7. Update frontmatter with audio src/duration

### Update the graph visualization

1. Modify `src/data/graph.json` or run `npm run build:graph`
2. Adjust 3D layout in `src/components/GraphNav/GraphNav3D.tsx`
3. Landmark positions in `src/components/GraphNav/GraphLandmark.tsx`

### Change the color scheme

Edit CSS variables in `src/styles/global.css`:
- Light mode: `:root { ... }`
- Dark mode: `[data-theme="dark"] { ... }`

### Add a new interactive figure

1. Create component in `src/components/Interactive/`
2. Use in chapter: `<ComponentName client:visible />`
3. Wrap in `<Figure>` for caption/styling

## Testing Checklist

- [ ] Chapter renders correctly on desktop (margin notes in margin)
- [ ] Chapter renders correctly on mobile (inline expandable notes)
- [ ] Dark mode works throughout
- [ ] 3D graph loads, orbit/fly modes work
- [ ] 2D fallback works when WebGL unavailable
- [ ] Audio player plays, speed controls work
- [ ] Podcast RSS validates (use Cast Feed Validator)
- [ ] Timeline navigation works
- [ ] Previous/next chapter links correct
- [ ] All internal links resolve
- [ ] Images have alt text
- [ ] Lighthouse score > 90 (except 3D page)

## Reference Documents

- **Outline:** Current thesis and chapter outline in `docs/outline.md`
- **PRD:** Full product requirements in `docs/after-the-book-prd.md`
- **Work Plan:** Detailed phase timeline in `docs/work-plan.md`
- **Workflow Guide:** Obsidian + Astro workflow in `docs/workflow-guide.md`
- **HTML Template:** Reference implementation in `reference/` (to port to Astro)

## Author Notes

This is a solo project by Irwin Chen. The content traces literacy from its first scribes to the age of AI-generated text, arguing that deep reading was always a minority practice inside an oral culture, and asking what happens when machines become the new clerisy. The form of the publication — interactive, multi-modal, navigable in 3D — is intentionally true to the subject matter: interrogating what a "book" can be in the post-literate era.
