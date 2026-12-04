# Machine files, described

The site publishes its own machine surfaces so a crawler, an agent or a reviewer can read the same facts without parsing HTML. None of them are a substitute for the page.

| File | Contains | Read by |
|---|---|---|
| /llms.txt | short index with descriptions | answer engines |
| /llms-full.txt | every page as plain text | indexers and reviewers |
| /ai.txt | crawler allow-list by user-agent | AI crawlers |
| /agent.json | capabilities, chains, plans, machine index | agent frameworks |
| /openapi.json | the API contract | clients and validators |
| /mcp.json | MCP tools and resources | MCP hosts |
| /security.txt | disclosure contact and policy | researchers |
| {url}.md | plain-text twin of that page | anyone diffing |

## Freshness

Every machine file carries the update date of the build. The registry version in a report is the same date, so a stale index and a stale report are distinguishable.

## What is deliberately absent

- No pricing behind a login.
- No score in llms.txt — scores are per address.
- No claim of a guarantee anywhere.
