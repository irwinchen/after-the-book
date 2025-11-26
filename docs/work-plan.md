# After the Book: Work Plan

## Working Parameters

- **Schedule:** 8am-12pm weekdays (4 hours/day, 20 hours/week)
- **Tools:** Claude Code (development), Gemini + Nano Banana + Veo3 (assets)
- **Approach:** Week-by-week planning, high-level phases for orientation

**Local paths:**
- Astro project: `/Users/irwinchen/Documents/PostLiterate`
- Obsidian vault: `/Users/irwinchen/vaults/PostLiterate`
- Old research vault: `/Users/irwinchen/vaults/Orality`

---

## High-Level Phases

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 0: Foundation + Reading Experience                         Weeks 1-2 │
│ Obsidian vault, Astro project, port existing template, deploy              │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 1: Navigation                                              Weeks 3-5 │
│ Timeline, 3D graph, 2D fallback, landing page                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 2: Content Push                                           Weeks 6-12 │
│ Write all 20 chapters                                                      │
│ Create figures and interactives as needed                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 3: Audio                                                 Weeks 13-16 │
│ Record all chapters, podcast infrastructure, Patreon setup                 │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 4: Polish + Launch                                       Weeks 17-18 │
│ Performance, accessibility, testing, soft launch                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Total timeline:** ~18 weeks (4.5 months)

Saved 2 weeks because the reading experience template already exists.

---

## Phase Details

### Phase 0: Foundation + Reading Experience (Weeks 1-2)

**Goal:** All infrastructure in place. Complete reading experience working. You can start writing.

**Week 1:**

| Day | Focus | Tasks |
|-----|-------|-------|
| Mon | Obsidian | Create vault, folder structure, install plugins, create templates |
| Tue | Obsidian | Port research from old vault, review and tag, create Project MOC |
| Wed | Astro | Initialize project, port CSS, create Base.astro, deploy to Amplify |
| Thu | Astro | Create Chapter.astro layout from template HTML structure |
| Fri | Astro | Content collection config, [...slug].astro page, test with sample content |

**Week 2:**

| Day | Focus | Tasks |
|-----|-------|-------|
| Mon | Components | Extract MarginNote component, port positioning JS |
| Tue | Components | Figure, Blockquote, Pullquote components |
| Wed | Components | ThemeToggle, lightbox functionality |
| Thu | Testing | Mobile testing, fix any responsive issues |
| Fri | Integration | Write 500 words of Introduction in Obsidian, export to Astro, verify end-to-end |

**Deliverables:**
- Working Obsidian vault with research migrated
- Astro project deployed to Amplify
- Full reading experience working (margin notes, dark mode, responsive)
- End-to-end flow proven: Obsidian → Astro → live site

---

### Phase 1: Navigation (Weeks 3-5)

### Phase 1: Navigation (Weeks 3-5)

**Goal:** All navigation modes working. Landing page complete.

**Week 3:**
- Port existing Timeline component as Astro island
- Create /timeline page
- Link milestones to chapters
- Create /read page (table of contents)

**Week 4:**
- Build 3D graph: Three.js scene setup, nodes rendering
- Orbit and fly controls
- Node interaction (hover, click to navigate)

**Week 5:**
- 3D graph: landmarks for Parts I-IV, entry animation
- 2D fallback graph
- Landing page with 3D hero
- WebGL detection and graceful fallback

**Deliverables:**
- Timeline, 3D graph, 2D graph all functional
- Landing page complete
- All navigation modes working

---

### Phase 2: Content Push (Weeks 6-12)

**Goal:** All 20 chapters written. Figures and interactives created as needed.

This is the writing-heavy phase. Development is light — mostly creating figures and fixing issues.

| Week | Writing Target | Dev/Assets |
|------|----------------|------------|
| 6 | Introduction + "Oral Creatures" | |
| 7 | "Defining Features of Orality" + "Literate Transformation" | Part I figures |
| 8 | "Persistence of Orality" + "Cybernetics" | |
| 9 | "Surveillance Capitalism" + "Nested Feedback Loops" | Feedback loop simulation |
| 10 | "Ludic Loops" + "Technological Double Bind" | |
| 11 | "Secondary Orality" + "Synthetic Orality" | |
| 12 | "Collapse of Critical Distance" + "Tacit Knowledge" + "Post-Literate Transition" + Part IV (4 chapters) | Final figures |

**Writing pace:** 2-3 chapters/week = ~4,000-6,000 words/week

Week 12 is heavier (5 chapters) but by then you'll have momentum. Adjust if needed.

**Deliverables:**
- All 20 chapters drafted and revised
- Key figures created
- 1-2 interactive simulations

---

### Phase 3: Audio (Weeks 13-16)

**Goal:** All chapters recorded. Podcast infrastructure live. Patreon configured.

**Week 13:**
- Set up S3 bucket + CloudFront for audio hosting
- Build AudioPlayer component
- Create podcast RSS endpoint
- Record Introduction (test run)

**Week 14:**
- Create /listen page
- Submit to Apple Podcasts, Spotify
- Set up Patreon with tiers
- Record Part I (5 chapters)

**Week 15:**
- Record Part II (5 chapters)
- Record Part III (5 chapters)

**Week 16:**
- Record Part IV (4 chapters)
- Test all audio on mobile
- Verify podcast feeds working in apps

**Recording pace:** ~5 chapters/week = 50-90 minutes of audio/week

**Deliverables:**
- All chapters have audio
- Public podcast feed live and in directories
- Patreon with private podcast feed
- AudioPlayer working on all chapter pages

---

### Phase 4: Polish + Launch (Weeks 17-18)

**Goal:** Everything works perfectly. Soft launch.

**Week 17:**
- Performance audit (Lighthouse, Core Web Vitals)
- Accessibility audit (keyboard nav, screen reader, reduce motion)
- Cross-browser testing (Chrome, Safari, Firefox, mobile)
- Fix any bugs found

**Week 18:**
- SEO: meta tags, Open Graph, structured data
- Set up Umami analytics
- Final content review (typos, broken links)
- Soft launch: share with small group for feedback
- Hard launch: announce publicly

**Deliverables:**
- Lighthouse > 90 (except 3D page)
- Zero accessibility blockers
- Analytics tracking
- Site live and announced

---

## Weekly Rhythm

Each week follows a rough pattern:

| Day | Focus |
|-----|-------|
| **Monday** | Planning + hardest work (fresh energy) |
| **Tuesday** | Deep work continues |
| **Wednesday** | Pivot day — switch between writing/dev if needed |
| **Thursday** | Wrap up week's main goal |
| **Friday** | Polish, test, prep next week |

**End of each week:** Update this work plan based on what actually happened.

---

## Parallel Tracks

Some work happens continuously in the background:

### Research (ongoing)
- As you write, you'll hit gaps. Note them, research later.
- Keep a "Research Needed" note in Obsidian
- Don't let research block writing — leave [TODO: research X] and move on

### Asset Creation (as needed)
- Figures: Create when chapter needs them, not before
- Use Gemini + Nano Banana for initial concepts
- Veo3 for any video explainers (stretch goal)

### Revision (weekly)
- Don't let chapters sit unrevised for weeks
- Aim to revise same week you draft, or the week after

---

## Decision Points

Build in explicit decision moments:

**End of Week 2:**
- Is the reading experience working correctly?
- Any issues with template port?
- Adjust Week 3 if needed

**End of Week 5:**
- Are all navigation modes working?
- Ready to start writing?

**End of Week 9 (mid-content):**
- Is the writing pace sustainable?
- Any chapters taking longer than expected?
- Adjust Weeks 10-12 if needed

**End of Week 12:**
- All chapters done? If not, push audio back.
- Are figures/interactives complete?

**End of Week 16:**
- All audio recorded?
- Ready to polish?

---

## Risk Factors

Things that could slow you down:

| Risk | Mitigation |
|------|------------|
| 3D graph takes longer than expected | Build 2D first, 3D can be "enhancement" |
| Writing pace slower than 2 chapters/week | Extend timeline or cut chapters |
| Audio recording issues | Test early (Week 13), adjust equipment/process |
| Scope creep on interactives | Limit to 2 simulations max |
| Perfectionism | "Done is better than perfect" — you can always revise post-launch |

---

## Tools by Phase

| Phase | Primary Tools |
|-------|---------------|
| 0 (Foundation) | Obsidian, Claude Code, AWS Console |
| 1 (Navigation) | Claude Code (Three.js/React/D3) |
| 2 (Content) | Obsidian (writing), Gemini/Nano Banana (figures) |
| 3 (Audio) | Recording software (Audacity/GarageBand), S3, Patreon |
| 4 (Polish) | Browser DevTools, Lighthouse, Umami |

---

## Weeks 1-2 Detailed Plan

Since we're starting now, here's the detailed breakdown:

### Week 1

#### Monday (4 hours)

**Focus: Obsidian Vault Setup**

| Time | Task |
|------|------|
| 8:00-8:30 | Create new vault "After the Book" |
| 8:30-9:00 | Create folder structure per setup guide |
| 9:00-9:30 | Install plugins: Templater, Dataview, Linter, Kanban |
| 9:30-10:30 | Create all templates: Source, Concept, Chapter, Figure |
| 10:30-11:00 | Create Dashboard with Dataview queries |
| 11:00-11:30 | Create Kanban board for chapter tracking |
| 11:30-12:00 | Create Project Home MOC with all 20 chapter links |

**End of day:** Vault is fully configured, empty but ready.

#### Tuesday (4 hours)

**Focus: Migrate Research**

| Time | Task |
|------|------|
| 8:00-9:00 | Review old vault, identify what to migrate |
| 9:00-10:30 | Copy source notes → 01_Sources/ (update frontmatter) |
| 10:30-11:30 | Copy concept notes → 02_Concepts/ (update frontmatter) |
| 11:30-12:00 | Review, tag, link migrated notes |

**End of day:** All valuable research in new vault, properly formatted.

#### Wednesday (4 hours)

**Focus: Astro Project Setup**

| Time | Task |
|------|------|
| 8:00-8:30 | Create GitHub repo, clone locally |
| 8:30-9:00 | Initialize Astro project with TypeScript |
| 9:00-10:00 | Copy styles.css to src/styles/, adapt for Astro |
| 10:00-10:30 | Create Base.astro layout (HTML shell, fonts, meta) |
| 10:30-11:30 | Connect to AWS Amplify, configure build |
| 11:30-12:00 | Deploy — verify site is live (even if empty) |

**End of day:** Astro project exists, deploys to Amplify on push.

#### Thursday (4 hours)

**Focus: Chapter Layout**

| Time | Task |
|------|------|
| 8:00-9:30 | Create Chapter.astro from post_template.html structure |
| 9:30-10:30 | Set up content collection (src/content/config.ts) |
| 10:30-11:30 | Create [...slug].astro page for dynamic routing |
| 11:30-12:00 | Create placeholder Introduction.mdx, verify it renders |

**End of day:** Basic chapter page works with static content.

#### Friday (4 hours)

**Focus: Verify + Plan Week 2**

| Time | Task |
|------|------|
| 8:00-9:00 | Test chapter rendering locally |
| 9:00-9:30 | Push to GitHub, verify Amplify deploys |
| 9:30-10:00 | View on phone — check basic responsiveness |
| 10:00-11:00 | Document issues, missing pieces |
| 11:00-12:00 | Plan Week 2 tasks in detail |

**End of day:** Know exactly what's left to make reading experience complete.

---

### Week 2

#### Monday (4 hours)

**Focus: MarginNote Component**

| Time | Task |
|------|------|
| 8:00-9:30 | Create MarginNote.astro component |
| 9:30-11:00 | Port positioning JS from script.js |
| 11:00-12:00 | Test desktop margin note alignment |

#### Tuesday (4 hours)

**Focus: Mobile + Interactions**

| Time | Task |
|------|------|
| 8:00-9:30 | Implement mobile inline notes with toggle |
| 9:30-11:00 | Port hover/tap interactions from script.js |
| 11:00-12:00 | Test bidirectional highlighting |

#### Wednesday (4 hours)

**Focus: Supporting Components**

| Time | Task |
|------|------|
| 8:00-9:00 | Create Figure.astro component |
| 9:00-9:30 | Create Blockquote.astro component |
| 9:30-10:00 | Create Pullquote.astro component |
| 10:00-11:00 | Create ThemeToggle.astro, port dark mode JS |
| 11:00-12:00 | Port lightbox functionality |

#### Thursday (4 hours)

**Focus: Navigation + Testing**

| Time | Task |
|------|------|
| 8:00-9:00 | Add previous/next chapter navigation |
| 9:00-10:00 | Create /read page (table of contents) |
| 10:00-12:00 | Full mobile testing, fix issues |

#### Friday (4 hours)

**Focus: End-to-End Test**

| Time | Task |
|------|------|
| 8:00-9:30 | In Obsidian, write ~500 words of Introduction |
| 9:30-10:00 | Export to Astro (copy, adjust syntax) |
| 10:00-10:30 | Add 2-3 margin notes |
| 10:30-11:00 | Deploy, verify everything works |
| 11:00-11:30 | Test on multiple devices |
| 11:30-12:00 | Update work plan, prep for Week 3 |

**End of Week 2:** Complete reading experience working. Ready to build navigation.

---

## Tracking Progress

Update weekly:

### Chapters

| # | Chapter | Status | Words | Audio |
|---|---------|--------|-------|-------|
| 1 | Introduction | Not started | — | — |
| 2 | Oral Creatures | Not started | — | — |
| 3 | Defining Features of Orality | Not started | — | — |
| 4 | The Literate Transformation | Not started | — | — |
| 5 | The Persistence of Orality | Not started | — | — |
| 6 | Cybernetics: Communication and Control | Not started | — | — |
| 7 | Surveillance Capitalism as Cybernetics | Not started | — | — |
| 8 | Nested Feedback Loops | Not started | — | — |
| 9 | Ludic Loops and the Deconstruction of Narrative | Not started | — | — |
| 10 | The Technological Double Bind | Not started | — | — |
| 11 | Secondary Orality and Training Data | Not started | — | — |
| 12 | Synthetic Orality | Not started | — | — |
| 13 | The Collapse of Critical Distance | Not started | — | — |
| 14 | Tacit Knowledge and Embodiment | Not started | — | — |
| 15 | The Post-Literate Transition | Not started | — | — |
| 16 | Bateson's Learning Levels | Not started | — | — |
| 17 | Second-Order Solutions | Not started | — | — |
| 18 | What to Preserve, What to Enhance | Not started | — | — |
| 19 | A New Synthesis | Not started | — | — |

Status: Not started → Outline → Draft → Revised → Final → Published

### Development

| Component | Status | Notes |
|-----------|--------|-------|
| Base.astro | Not started | |
| Chapter.astro | Not started | Port from post_template.html |
| MarginNote | Not started | Port from template |
| Figure | Not started | Port from template |
| ThemeToggle | Not started | Port from template |
| Lightbox | Not started | Port from script.js |
| Timeline | Not started | Port existing React app |
| GraphNav3D | Not started | |
| GraphNav2D | Not started | |
| AudioPlayer | Not started | |
| Landing page | Not started | |
| /read page | Not started | |
| /timeline page | Not started | |
| /graph page | Not started | |
| /listen page | Not started | |
| Podcast RSS | Not started | |

Status: Not started → In progress → Working → Polished

---

## Notes

*Update this section as you go with learnings, decisions, changes to plan.*

**Pre-Week 1:**
- Existing chapter template (HTML/CSS/JS) available — saves ~2 weeks
- Template includes: margin notes, dark mode, lightbox, responsive layout

**Week 1:**
- (to be filled in)

**Week 2:**
- (to be filled in)

