# After the Book: planned features and integrations

Moved out of CLAUDE.md to keep that file short. Text is unchanged.

## 3D Graph (GraphNav3D)

### Visual Design

- Nodes: Billboarded text labels (not 3D extruded type)
- Edges: Thin lines connecting related nodes
- Landmarks: Glowing beacons for each Part (I-IV) as orientation points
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

1. Chapters live in vault at `03_Chapters/Part X/`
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
