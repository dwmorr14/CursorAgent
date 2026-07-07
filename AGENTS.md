# CursorAgent

This repository holds reusable Cursor Agent artifacts: subagents, skills, and related configuration for AI-assisted workflows.

## Available agents

### news-summarizer

Summarizes the most recent and hottest news from trusted media sources on the internet.

**Invoke with:**
- Natural language: *"Give me a news briefing"* or *"What's the top news today?"*
- Subagent mention: *"Use the news-summarizer agent"*
- Slash command: `/news-summarizer`

**Definition:** `.cursor/agents/news-summarizer.md`

**Behavior:** Read-only. Uses web search to gather stories from wire services and major newspapers of record, cross-references major stories, and returns a structured briefing with source links.

## Adding agents

Place new subagent definitions in `.cursor/agents/` as Markdown files with YAML frontmatter (`name`, `description`, `model`, `readonly`, `is_background`). Commit them to this repo so teammates and cloud agents can use them.
