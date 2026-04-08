# deep-research

AI-powered deep research platform. Given a question, it decomposes it into sub-questions, iteratively searches the web, and synthesizes a cited markdown report using Claude.

## Architecture

```
src/
  orchestrator/   — question decomposition and iterative search loop
  search/         — search provider integrations (Brave Search)
  synthesis/      — LLM synthesis and report generation (Claude)
  api/            — REST API (Express)
  cli/            — CLI entrypoint (Commander)
```

## Setup

```bash
cp .env.example .env
# fill in ANTHROPIC_API_KEY and BRAVE_API_KEY
npm install
```

## Usage

### CLI
```bash
npm run dev research "What are the latest breakthroughs in fusion energy?"
```

### API
```bash
npm run api
# POST http://localhost:3000/research
# { "question": "..." }
```

## Environment Variables

| Variable | Description |
|---|---|
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude |
| `BRAVE_API_KEY` | Brave Search API key |
| `PORT` | API server port (default: 3000) |
