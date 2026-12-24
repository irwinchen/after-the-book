# After the Book: design system

Moved out of CLAUDE.md to keep that file short. Text is unchanged.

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
