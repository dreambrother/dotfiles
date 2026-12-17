---
name: Context7 docs
description: >-
  Fetch current library documentation via the ctx7 CLI. Use only when the task
  depends on version-specific, recent, rare or fast-changing library APIs, or
  when local knowledge looks unreliable. Do not use for general language syntax,
  stable well-known APIs, or code edits that need no new library API.
---

# Context7 docs

Retrieve up-to-date library documentation and code examples with the `ctx7` CLI.

Run commands with `npx ctx7@latest` (or bare `ctx7` if globally installed):

```bash
npx ctx7@latest library <name> "<what to look up>"
npx ctx7@latest docs <libraryId> "<what to look up>"
```

## Workflow

1. Resolve the library ID:

   ```bash
   npx ctx7@latest library "Next.js" "How to set up app router with a proxy"
   ```

   Use the official name with proper punctuation (`Next.js`, not `nextjs`). Always
   pass a specific query — it ranks results. Skip this step only if the user already
   gave a library ID like `/org/project` or `/org/project/version`.

2. Pick the best match: exact name match, description relevance, more code snippets,
   higher source reputation, higher benchmark score.

3. Fetch docs:

   ```bash
   npx ctx7@latest docs /vercel/next.js "How to set up app router with a proxy"
   ```

   Pass a version with `--tag` when the project or question names one:

   ```bash
   npx ctx7@latest docs /vercel/next.js "How to set up app router" --tag 16.2.9
   ```

   Add `--language TypeScript` to rank examples in the user's language first.

4. Answer from the fetched documentation.

## Rules

- One topic per `docs` call. Split distinct concepts into separate calls unless the
  question is how they interact. Vague one-word queries return shallow results.
- Do not run more than 3 commands per question. After 3 attempts, use the best result.
- Do not include secrets, credentials, or proprietary code in queries.
- On a quota error, tell the user and suggest `npx ctx7@latest login` or setting
  `CONTEXT7_API_KEY`. Do not silently fall back to training data — say that Context7
  was not used and why.

## Authentication

Works without authentication. For higher rate limits, either:

```bash
export CONTEXT7_API_KEY=your_key
# or
npx ctx7@latest login
```
