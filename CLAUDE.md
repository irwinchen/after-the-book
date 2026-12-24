# CLAUDE.md

**After the Book: AI and the Post-Literate Future** is an interactive web publication about how AI exploits human orality through conversational interfaces that collapse critical distance. It's built with Astro, MDX and React islands. Solo project by Irwin Chen. The form (interactive, multi-modal, navigable in 3D) is meant to match the subject: what a "book" can be in the post-literate era.

This repo is one part of the PostLiterate project. Related repos: postliterate-site, virgil (Arcadia lives in `apps/arcadia`), virgil-ios-prototype, bookpipe, orality-bookmark-automation.

**Local paths (Irwin's Mac only, not in cloud sessions):**
- Astro project: `/Users/irwinchen/Documents/PostLiterate`
- Obsidian vault: `/Users/irwinchen/vaults/PostLiterate`

## Commands

Node.js 18+ and npm 9+.

```bash
npm install
npm run dev          # http://localhost:4321 (fixed port)
npm run build        # → ./dist/
npm run preview      # preview build at :4321
npm run check        # TypeScript type checking
npm run build:graph  # regenerate graph.json (script not written yet)
```

## What exists now

- Layouts: `src/layouts/Base.astro`, `src/layouts/Chapter.astro`
- Components: MarginNote, Figure, Blockquote, Pullquote (`src/components/`)
- Timeline: React component in `src/components/Timeline/`, page at `src/pages/timeline.astro`
- Content collection: schema in `src/content/config.ts`, one sample chapter (`src/content/chapters/introduction.mdx`)
- Routing: `src/pages/[...slug].astro`
- Styles: `src/styles/global.css` (ported from `reference/styles.css`), `src/styles/timeline.css`

**Planned, not built:** 3D graph navigation (Three.js via react-three-fiber), `graph.json` and its build script, audio player, podcast RSS feed, Obsidian export script.

## Architecture rules

1. **Content as MDX.** Chapters are MDX files in `src/content/chapters/`, with metadata in frontmatter.
2. **Astro islands.** React components use `client:visible` or `client:load`.
3. **Graph generation.** A build script reads each chapter's `related` frontmatter and writes `graph.json`.
4. **Margin notes.** Port the positioning logic from `reference/script.js`. Notes align with anchor text on desktop and collapse inline on mobile.
5. **No Tailwind.** Custom CSS on Van de Graaf proportions (see `reference/styles.css`).

## Tech stack

Astro 5 with MDX and React. D3 for 2D graphics, Three.js planned for 3D. Hosted on AWS Amplify. Umami for analytics, Patreon for sponsorship, audio on S3 + CloudFront.

## Style rules

- Fonts: Alegreya (serif) and Alegreya Sans (sans-serif) via Google Fonts.
- Light mode: background `#F3EFE1`, text `#2C2C2C`, accent `#E53E33`. Dark mode via `[data-theme="dark"]` on `<html>`.
- Border radius 2-4px max. No gradients except header/footer fade overlays. Shadows only on hover states.
- Touch targets 44px minimum.
- Breakpoints: desktop > 1024px, tablet 641-1024px, mobile ≤ 640px.

## Key files

| File | Purpose | Status |
|------|---------|--------|
| `src/layouts/Chapter.astro` | Main reading layout | Built |
| `src/components/MarginNote.astro` | Sidenote system | Built |
| `src/content/config.ts` | Content collection schema | Built |
| `src/components/Timeline/` | Timeline navigation | Built |
| `src/components/GraphNav/GraphNav3D.tsx` | Three.js 3D graph | Planned |
| `src/data/graph.json` | Node/edge data for the graph | Planned |
| `src/pages/podcast.xml.ts` | Podcast RSS feed | Planned |
| `scripts/build-graph.js` | Extracts relationships from content | Planned |

## Deployment

AWS Amplify deploys automatically on push to `main`. Build output is `dist/`.

## Read these when the task touches them

- `docs/design-system.md`: CSS variables, typography scale, grid, interactions (margin notes, theme toggle, lightbox), full style rules. Read before CSS or layout work.
- `docs/content-and-components.md`: chapter frontmatter schema, length targets, MarginNote / Figure / AudioPlayer usage. Read before writing chapters or components.
- `docs/features.md`: 3D graph design and controls, Obsidian export, audio and podcast, Umami analytics, Patreon. Read before work on any of these.
- `docs/common-tasks.md`: steps to add a chapter, update the graph, change colors, add an interactive figure.
- `docs/testing-checklist.md`: checks before a release.
- `docs/after-the-book-prd.md` (product requirements), `docs/work-plan.md` (phases), `docs/workflow-guide.md` and `docs/obsidian-vault-setup.md` (Obsidian + Astro workflow).
- `reference/`: the original HTML template being ported to Astro. `styles.css` has the CSS variables, 9-column grid, typography and dark mode. `script.js` has margin note positioning, hover interactions, lightbox and theme toggle. `post_template.html` is the structure for `Chapter.astro`.
