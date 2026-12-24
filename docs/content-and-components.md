# After the Book: content schema and components

Moved out of CLAUDE.md to keep that file short. Text is unchanged.

## Content Schema

### Chapter Frontmatter

```yaml
---
title: string                    # Chapter title
slug: string                     # URL slug
part: 1 | 2 | 3 | 4             # Book part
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
- ~20 chapters total across 4 parts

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
