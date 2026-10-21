# After the Book: AI and the Post-Literate Future

An interactive web publication by Irwin Chen.

Deep literacy has always belonged to a small clerisy inside an oral majority. AI is becoming a clerisy of machines. The question is what happens to the rest of us as we become lay literates again, and what new orality grows from that.

The book follows one arc: scarcity → abundance → saturation → super-saturation, then what comes after. Eight sections, 29 chapters, readable on the web, with audio for every chapter.

## Docs

- [`docs/outline.md`](docs/outline.md) — current thesis and chapter outline
- [`docs/after-the-book-prd.md`](docs/after-the-book-prd.md) — product requirements
- [`docs/work-plan.md`](docs/work-plan.md) — schedule and progress tracking
- [`docs/obsidian-vault-setup.md`](docs/obsidian-vault-setup.md) — vault structure
- [`docs/workflow-guide.md`](docs/workflow-guide.md) — Obsidian → Astro writing workflow
- [`CLAUDE.md`](CLAUDE.md) — guidance for Claude Code

## Commands

Built with Astro and MDX. Requires Node.js 18+.

| Command               | Action                                  |
| :-------------------- | :-------------------------------------- |
| `npm install`         | Install dependencies                    |
| `npm run dev`         | Start dev server at `localhost:4321`    |
| `npm run build`       | Build the production site to `./dist/`  |
| `npm run preview`     | Preview the build locally               |
| `npm run check`       | TypeScript type checking                |

Deploys automatically to AWS Amplify on push to `main`.
