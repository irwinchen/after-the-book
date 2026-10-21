# After the Book: Obsidian Vault Configuration

**Vault location:** `/Users/irwinchen/vaults/PostLiterate`

## Philosophy

The vault serves two purposes:
1. **Research environment** — Gathering sources, developing ideas, making connections
2. **Content source** — Chapters that export cleanly to Astro with minimal transformation

Keep these two modes distinct but connected. Research feeds writing; writing reveals gaps in research.

---

## Folder Structure

```
After the Book/
├── 00_Inbox/                    # Quick capture, unsorted
├── 01_Sources/                  # Literature notes, citations
│   ├── Books/
│   ├── Articles/
│   ├── Videos/
│   └── Podcasts/
├── 02_Concepts/                 # Atomic concept notes
├── 03_Chapters/                 # Publishable chapter drafts
│   ├── Introduction/
│   ├── Part I/
│   ├── Part II/
│   ├── Part III/
│   ├── Part IV/
│   ├── Part V/
│   ├── Part VI/
│   └── Part VII/
├── 04_Figures/                  # Figure descriptions, data, sketches
├── 05_Audio/                    # Recording notes, scripts, timestamps
├── 06_Meta/                     # Project management
│   ├── MOCs/
│   ├── Outlines/
│   └── Decisions/
├── Templates/
└── Assets/
    └── images/
```

### Folder purposes

**00_Inbox/** — Dump everything here first. Process later. Zero friction capture.

**01_Sources/** — One note per source. Contains: bibliographic info, key quotes, your summary, links to concepts it informs. Named: `@AuthorYear Title.md` (e.g., `@Ong1982 Orality and Literacy.md`)

**02_Concepts/** — Atomic notes. One idea per note. These are your building blocks. Named by concept: `Synthetic Orality.md`, `Ludic Loops.md`, `Tacit Knowledge.md`

**03_Chapters/** — Publishable drafts. These export to Astro. Strict frontmatter. Named by slug: `every-baby-is-oral.md`, `lay-literacy.md`

**04_Figures/** — Notes about each figure: what it should show, data sources, sketch ideas, alt text. Links to relevant chapters.

**05_Audio/** — Recording session notes, episode scripts (if you script), timestamps for editing, show notes drafts.

**06_Meta/** — MOCs, outlines, decisions log. Project management without cluttering content folders.

---

## Frontmatter Schema

### Source notes (01_Sources/)

```yaml
---
type: source
source_type: book | article | video | podcast | website
title: "Orality and Literacy"
author: "Walter J. Ong"
year: 1982
publisher: "Methuen"
isbn: "978-0415281294"
url: 
tags: [orality, literacy, media-theory]
status: reading | completed | reference
rating: 
date_added: 2025-11-26
---
```

### Concept notes (02_Concepts/)

```yaml
---
type: concept
title: "Synthetic Orality"
aliases: [tertiary orality, AI orality]
tags: [orality, AI, core-concept]
sources: ["[[&lt;at&gt;Ong1982 Orality and Literacy]]", "[[&lt;at&gt;Zuboff2019 Surveillance Capitalism]]"]
chapters: ["[[synthetic-orality]]", "[[introduction]]"]
status: seed | developing | mature
created: 2025-11-26
updated: 
---
```

### Chapter drafts (03_Chapters/)

**This matches the Astro schema exactly:**

```yaml
---
type: chapter
title: "Synthetic Orality"
slug: synthetic-orality
part: 7          # 0 = Introduction, 1-7 = Parts I-VII
order: 2
description: "AI talks back. Super-saturation reaches the voice, not just text."
tags: [orality, AI, secondary-orality]
related: [the-voice-comes-back, machines-reading-for-us, the-new-lay-literacy]
audio:
  recorded: false
  duration: 
  src: 
video:
  recorded: false
  youtube: 
status: outline | draft | revised | final
word_target: 2000
word_count: 
created: 2025-11-26
updated: 
---
```

### Figure notes (04_Figures/)

```yaml
---
type: figure
title: "Nested Feedback Loops Diagram"
figure_id: fig-feedback-loops
chapter: "[[nested-feedback-loops]]"
format: interactive | static | video
description: "Four-layer diagram showing user experience, algorithmic optimization, training, and economic imperatives"
alt_text: 
data_source: 
status: concept | sketched | built | final
created: 2025-11-26
---
```

---

## Templates

### Template: Source Note

Location: `Templates/Source.md`

```markdown
---
type: source
source_type: {{source_type}}
title: "{{title}}"
author: "{{author}}"
year: 
publisher: 
isbn: 
url: 
tags: []
status: reading
rating: 
date_added: {{date}}
---

# {{title}}

## Summary



## Key Quotes

> 

## Key Concepts

- 

## Connections

- Related to: 
- Informs chapters: 
- Contradicts/tensions: 

## My Thoughts


```

### Template: Concept Note

Location: `Templates/Concept.md`

```markdown
---
type: concept
title: "{{title}}"
aliases: []
tags: []
sources: []
chapters: []
status: seed
created: {{date}}
updated: 
---

# {{title}}

## Definition



## Key Points

- 

## Examples



## Tensions / Open Questions



## Sources

- 

## Appears In (Chapters)

- 
```

### Template: Chapter Draft

Location: `Templates/Chapter.md`

```markdown
---
type: chapter
title: "{{title}}"
slug: {{slug}}
part: 
order: 
description: ""
tags: []
related: []
audio:
  recorded: false
  duration: 
  src: 
video:
  recorded: false
  youtube: 
status: outline
word_target: 2000
word_count: 
created: {{date}}
updated: 
---

# {{title}}

## Outline

- 

## Draft

<!-- Target: 1,500-2,500 words -->
<!-- Current: {{word_count}} -->



---

## Margin Notes

<!-- Use this format inline: ==anchor text==^[margin note content] -->
<!-- Or collect them here and integrate later -->

1. 

## Figures

- [ ] Figure: 

## Connections

- Builds on: 
- Leads to: 
- Related concepts: 

## Open Questions

- 

## Sources Used

- 
```

---

## Recommended Plugins

### Essential

**Templater** — Dynamic templates with dates, prompts, cursor placement
- Auto-insert date, slug generation, word count

**Dataview** — Query your vault like a database
- Dashboard showing chapter status, word counts, what needs work
- List all sources tagged with a concept
- Track progress across parts

**Linter** — Auto-format frontmatter, consistent styling

### Highly Useful

**Kanban** — Visual board for chapter status
- Columns: Outline → Draft → Revised → Final → Published

**Calendar** — Daily notes for writing sessions, research logs

**Outliner** — Better outline manipulation (fold, move, zoom)

**Citations** (or Zotero Integration) — If you use a reference manager

**Word Count** — Shows word count in status bar; can auto-update frontmatter

### Nice to Have

**Excalidraw** — Sketch figures and diagrams directly in vault

**Graph Analysis** — Enhanced graph view with clustering, metrics

**Hover Editor** — Edit linked notes in hover popups without leaving current note

**Tag Wrangler** — Rename, merge, organize tags

---

## Dataview Queries

### Dashboard: Chapter Progress

Create `06_Meta/Dashboard.md`:

```dataview
TABLE 
  part as "Part",
  status as "Status",
  word_count as "Words",
  word_target as "Target",
  round(word_count / word_target * 100) + "%" as "Progress"
FROM "03_Chapters"
WHERE type = "chapter"
SORT part ASC, order ASC
```

### Chapters Missing Audio

```dataview
LIST
FROM "03_Chapters"
WHERE type = "chapter" AND audio.recorded = false AND status = "final"
SORT part ASC, order ASC
```

### Sources Not Yet Processed

```dataview
LIST
FROM "01_Sources"
WHERE status = "reading"
SORT date_added DESC
```

### Concepts by Maturity

```dataview
TABLE status, length(sources) as "Sources", length(chapters) as "Used In"
FROM "02_Concepts"
GROUP BY status
SORT status ASC
```

### Orphan Concepts (not linked to any chapter)

```dataview
LIST
FROM "02_Concepts"
WHERE length(chapters) = 0
```

---

## Writing Workflow

### 1. Research Phase

```
Source → Concept → Chapter
```

1. **Capture source** in `01_Sources/` using template
2. While reading, create/link **concept notes** in `02_Concepts/`
3. Concept notes accumulate evidence, quotes, connections
4. When concept is "mature," it's ready to support chapter writing

### 2. Writing Phase

```
Outline → Draft → Margin Notes → Revise
```

1. Create chapter in `03_Chapters/Part X/` using template
2. Write **outline** first — what's the arc, what concepts appear
3. Write **draft** — get words down, link to concepts freely
4. Add **margin notes** — either inline or collected at bottom
5. **Revise** — tighten, hit word target, check flow

### 3. Margin Note Syntax

In Obsidian, use this pattern (will need transformation for Astro):

**Option A: Inline with highlight + footnote**
```markdown
For 200,000 years, our cognition ==evolved for face-to-face communication==^[Research on Dunbar's number suggests our brains are optimized for about 150 stable relationships.].
```

**Option B: Custom syntax**
```markdown
For 200,000 years, our cognition <mn id="1">evolved for face-to-face communication</mn>.

<!-- At bottom or in separate section -->
<margin-notes>
1: Research on Dunbar's number suggests our brains are optimized for about 150 stable relationships.
</margin-notes>
```

**Option C: Block reference**
```markdown
For 200,000 years, our cognition evolved for face-to-face communication. ![[margin-notes#mn-1]]
```

Recommendation: **Option A** is most readable while writing. Transform script can convert to Astro's `<MarginNote>` component.

### 4. Export to Astro

A build script (Node.js or Python) can:

1. Copy `03_Chapters/**/*.md` to Astro's `src/content/chapters/`
2. Transform Obsidian links `[[slug]]` to standard markdown `[text](/slug)`
3. Transform margin note syntax to `<MarginNote>` components
4. Strip Obsidian-specific frontmatter fields
5. Validate against Astro schema

This can be a manual step or automated via GitHub Action when vault is committed.

---

## Graph Synergy

Your Obsidian graph and your site's 3D graph can share DNA:

**In Obsidian:**
- Link chapters to each other: `[[lay-literacy]]`, `[[the-new-lay-literacy]]`
- The `related` frontmatter can be auto-generated from these links

**Export script:**
- Parse all chapter files
- Extract `[[wikilinks]]` between chapters
- Generate `graph.json` for Three.js visualization

The graph you see in Obsidian becomes the graph you navigate on the site.

---

## Project MOC

Create `06_Meta/MOCs/Project Home.md`:

```markdown
# After the Book: AI and the Post-Literate Future

## Quick Links
- [[Dashboard]]
- [[Kanban Board]]
- [[Timeline Data]]
- [[Graph Data]]

## Thesis
Deep literacy has always belonged to a small clerisy inside an oral majority. AI is becoming a clerisy of machines. What happens to the rest of us as we become lay literates again, and what new orality grows from that?

Full outline with chapter bullets: `docs/outline.md` in the Astro repo.

## Sections

### Introduction: How Literate Were We?
- [[reading-in-a-distraction-war-zone]]
- [[the-question-behind-post-literate]]

### Part I: Oral by Default
- [[every-baby-is-oral]]
- [[what-orality-is]]
- [[a-brilliant-narrowing]]
- [[unbundling-literacy]]

### Part II: Scarcity
- [[counting-and-reciting]]
- [[mapping-literacy]]
- [[ten-percent]]
- [[scripts-and-states]]
- [[the-burning-of-the-maya-books]]

### Part III: Abundance
- [[the-chained-book]]
- [[lay-literacy]]
- [[the-press-lets-loose]]

### Part IV: Saturation
- [[coleridges-clerisy]]
- [[the-language-instrument]]
- [[brain-fag]]

### Part V: The Great Divide
- [[the-carothers-mcluhan-chain]]
- [[luria-in-uzbekistan]]
- [[what-schooling-does]]
- [[the-voice-comes-back]]

### Part VI: Super-Saturation
- [[time-enough-at-last]]
- [[the-library-of-babel]]
- [[the-ratio-of-record-to-attention]]
- [[machines-reading-for-us]]

### Part VII: After the Book
- [[what-didnt-die]]
- [[synthetic-orality]]
- [[the-new-lay-literacy]]
- [[the-shakespeares-of-minecraft]]

## Status
- Chapters drafted: X / 29
- Chapters final: X / 29
- Audio recorded: X / 29
- Total words: X / ~58,000

## Recent Activity
```dataview
TABLE file.mtime as "Modified"
FROM "03_Chapters"
SORT file.mtime DESC
LIMIT 5
```
```

---

## Initial Setup Checklist

- [ ] Create folder structure
- [ ] Install plugins: Templater, Dataview, Linter, Kanban
- [ ] Configure Templater with Templates folder
- [ ] Create templates: Source, Concept, Chapter, Figure
- [ ] Create Dashboard with Dataview queries
- [ ] Create Kanban board for chapter tracking
- [ ] Create Project Home MOC
- [ ] Import key sources from old vault (if migrating)
- [ ] Set up daily note template for writing sessions

---

## Migration from Existing Vault

If pulling content from `/Users/irwinchen/vaults/Orality`:

1. Copy relevant permanent notes → `02_Concepts/`
2. Copy source notes → `01_Sources/`
3. Copy MOCs → `06_Meta/MOCs/` (as reference, may need restructuring)
4. **Don't copy chapters** — start fresh with new template/structure
5. Review concept notes, update frontmatter to new schema
6. Link concepts to planned chapters

The research transfers. The writing starts clean.

---

## Appendix: Previous Project Home Sections (pre Oct 2026)

Replaced on 2026-10-21 by the outline in `docs/outline.md`. Kept for reference.

```markdown
## Parts

### Part I: Orality in the Brain
- [[introduction]]
- [[oral-creatures]]
- [[defining-features-of-orality]]
- [[literate-transformation]]
- [[persistence-of-orality]]

### Part II: The Cybernetic Human
- [[cybernetics-communication-and-control]]
- [[surveillance-capitalism-as-cybernetics]]
- [[nested-feedback-loops]]
- [[ludic-loops]]
- [[technological-double-bind]]

### Part III: The AI Transformation
- [[secondary-orality-and-training-data]]
- [[synthetic-orality]]
- [[collapse-of-critical-distance]]
- [[tacit-knowledge-and-embodiment]]
- [[post-literate-transition]]

### Part IV: The Choice Ahead
- [[bateson-learning-levels]]
- [[second-order-solutions]]
- [[what-to-preserve-what-to-enhance]]
- [[new-synthesis]]
```
