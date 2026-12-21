# After the Book: common tasks

Moved out of CLAUDE.md to keep that file short. Text is unchanged.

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
