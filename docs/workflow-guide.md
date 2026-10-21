# After the Book: Workflow Guide

## Research Workflow

### 1. Capture

When you encounter something relevant (book, article, video, podcast, tweet, idea):

**If it's a source:**
1. Create new note in `01_Sources/` using Source template
2. Name it `@AuthorYear Title.md` (e.g., `@Ong1982 Orality and Literacy.md`)
3. Fill in bibliographic info
4. Set status to `reading`

**If it's a fleeting idea:**
1. Drop it in `00_Inbox/` — just a quick note, no formatting required
2. Process later (weekly review)

### 2. Process Sources

As you read:

1. **Summarize** — Write a 2-3 sentence summary of the main argument
2. **Quote** — Pull key quotes (with page numbers if applicable)
3. **Connect** — Ask: What concepts does this inform? What chapters could use this?
4. **React** — Write your own thoughts at the bottom

When done reading, change status to `completed`.

### 3. Extract Concepts

When you notice a recurring idea across sources, or something that deserves its own note:

1. Create note in `02_Concepts/` using Concept template
2. Name it by the concept (e.g., `Synthetic Orality.md`, `Ludic Loops.md`)
3. Write a clear definition in your own words
4. Link back to sources: `[[&Ong1982 Orality and Literacy]]`
5. Note which chapters might use this concept
6. Set status: `seed` → `developing` → `mature`

**Concept statuses:**
- `seed` — Just identified, needs more development
- `developing` — Has some substance, still gathering evidence
- `mature` — Well-defined, ready to support chapter writing

### 4. Build Connections

The power of the vault is in the links:

- **Source → Concept:** "This book talks about X" → link to concept note
- **Concept → Concept:** "X relates to Y" → link between concepts
- **Concept → Chapter:** "X belongs in Chapter 3" → add to concept's `chapters` field
- **Chapter → Concept:** While writing, link to concepts as you use them

Use Obsidian's graph view to see connections emerge.

### 5. Research Triggers

While writing a chapter, you'll hit gaps:

1. Don't stop writing — leave a `[TODO: research X]` marker
2. After the writing session, review your TODOs
3. Either research immediately or add to a "Research Needed" list in `06_Meta/`

---

## Writing Workflow

### 1. Start a Chapter

1. Create note in the right section folder (e.g., `03_Chapters/Part I/every-baby-is-oral.md`). Check `docs/outline.md` for the chapter's slot and bullets
2. Use Chapter template
3. Fill in frontmatter: `slug`, `part` (0 = Introduction, 1-7 = Parts I-VII), `order`, `description`
4. Set status to `outline`
5. Drag card to "Outline" column on Kanban board (if not already there)

### 2. Outline

Before writing prose:

1. List the main points in order
2. Note which concepts appear
3. Identify what sources you'll draw from
4. Estimate where margin notes might go

### 3. Draft

1. Change status to `draft`
2. Drag Kanban card to "Draft" column
3. Write. Don't edit heavily — get words down.
4. Link to concepts as you go: `[[Synthetic Orality]]`
5. Add margin notes inline: `==anchor text==^[margin note content]`
6. Target: 1,500-2,500 words

### 4. Revise

1. Change status to `revised`
2. Drag Kanban card to "Revised" column
3. Read aloud — catch awkward phrasing
4. Tighten prose, cut fluff
5. Check margin notes — are they necessary? Well-placed?
6. Verify word count is in range
7. Update `word_count` in frontmatter

### 5. Finalize

1. Change status to `final`
2. Drag Kanban card to "Final" column
3. Ready for export to Astro

### 6. Publish

1. Export to Astro (copy, adjust syntax)
2. Test locally
3. Deploy
4. Change status to `published` (optional)
5. Drag Kanban card to "Published" column

---

## Kanban Board Usage

The Kanban board gives you a visual snapshot of all 29 chapters.

### Columns

| Column | Meaning |
|--------|---------|
| **Outline** | Chapter exists, structure planned, not yet written |
| **Draft** | First draft in progress or complete |
| **Revised** | Edited, tightened, margin notes polished |
| **Final** | Ready for publication |
| **Published** | Live on the site |

### How to Use

1. **Start of project:** All 29 chapters are cards in "Outline" column
2. **As you work:** Drag cards right as they progress
3. **Daily glance:** See where everything stands
4. **Planning:** Look at what's in Draft — those need revision. Look at what's in Outline — those need writing.

### Tips

- Don't move a card until the previous stage is truly done
- If you need to go backward (Final → Revised for more edits), that's fine — drag it back
- The goal: all cards in "Published" column

---

## Daily Practice

### Start of Session (10 min)

1. Open Kanban board — where did you leave off?
2. Open Dashboard — check progress stats
3. Decide: Writing day or research day?
4. Pick one chapter or one research task

### During Session

**If writing:**
- Work on one chapter
- Don't switch chapters mid-session
- Leave `[TODO]` markers for research gaps
- Aim for 500-1,000 words per session

**If researching:**
- Process sources in `01_Sources/`
- Extract concepts to `02_Concepts/`
- Fill gaps identified during writing

### End of Session (5 min)

1. Update chapter status if changed
2. Move Kanban card if appropriate
3. Update `word_count` in frontmatter
4. Note tomorrow's starting point in daily note (optional)

---

## Weekly Review (Friday)

1. **Inbox zero:** Process anything in `00_Inbox/`
2. **Source review:** Any sources stuck in `reading` status?
3. **Concept review:** Any `seed` concepts ready to develop?
4. **Progress check:** How many chapters moved columns this week?
5. **Plan next week:** Which chapters to focus on?
6. **Update work plan:** Note any timeline adjustments

---

## Export to Astro

When a chapter is `final`:

### 1. Copy Content

Copy the chapter from Obsidian to `src/content/chapters/[slug].mdx`

### 2. Adjust Frontmatter

Obsidian frontmatter:
```yaml
type: chapter
title: "Introduction"
slug: introduction
# ... etc
```

Astro frontmatter (remove Obsidian-only fields):
```yaml
title: "Introduction"
slug: introduction
part: 1
order: 1
description: "..."
tags: []
related: []
audio:
  src: ""
  duration: ""
```

### 3. Convert Margin Notes

Obsidian syntax:
```
==anchor text==^[This is the margin note.]
```

Astro MDX syntax:
```
<MarginNote id="1">anchor text</MarginNote>

{/* At bottom or in component */}
```

(Exact syntax depends on how you build the MarginNote component)

### 4. Convert Links

Obsidian:
```
[[oral-creatures]]
```

MDX:
```
[Oral Creatures](/oral-creatures)
```

### 5. Test Locally

```bash
npm run dev
```

Visit the chapter page, verify:
- Prose renders correctly
- Margin notes appear and position properly
- Links work
- Figures display

### 6. Deploy

```bash
git add .
git commit -m "Add Introduction chapter"
git push
```

Amplify auto-deploys.

---

## Quick Reference

| I want to... | Do this |
|--------------|---------|
| Capture a new source | Create note in `01_Sources/` with Source template |
| Note a concept | Create note in `02_Concepts/` with Concept template |
| Start a chapter | Create note in `03_Chapters/Part X/` with Chapter template |
| See my progress | Open Dashboard or Kanban board |
| Find orphan concepts | Check Dashboard query |
| See what needs audio | Check Dashboard query |
| Plan a figure | Create note in `04_Figures/` with Figure template |
