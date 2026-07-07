# CursorAgent

Repository for creating and sharing [Cursor Agent](https://cursor.com/docs) artifacts—subagents, skills, rules, and related configuration.

## Agents

| Agent | Description | Invoke |
|-------|-------------|--------|
| **news-summarizer** | Summarizes the most recent and hottest news from trusted media sources | `/news-summarizer` or ask for a news briefing |

See [AGENTS.md](./AGENTS.md) for details on each agent.

## Project structure

```
.cursor/
  agents/          # Subagent definitions (*.md)
    news-summarizer.md
AGENTS.md          # Agent catalog and usage
README.md
```

## Usage

1. Clone this repo or copy `.cursor/agents/` into your own project.
2. In Cursor, invoke an agent by name or describe what you need in natural language.
3. The parent agent can also delegate automatically when your request matches an agent's `description`.

### news-summarizer example

```
/news-summarizer

Summarize today's top news from trusted sources.
```

The agent searches Reuters, AP, BBC, NPR, major newspapers, and other outlets of record, then returns a structured briefing with source links.

## Contributing

Add new agents as `.cursor/agents/<name>.md` files with YAML frontmatter. Update `AGENTS.md` and this README when adding agents.
