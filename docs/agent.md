# Give an agent a read-only scanner

Agents read the same report people do. The MCP endpoint exposes three tools, each mapping to one public read, plus the machine files as resources.

| Tool | Input | Returns |
|---|---|---|
| scan_address | chain, address | score, findings, registry version |
| get_findings | chain, address | findings only, for a diff loop |
| get_registry | chain, cursor | paged spender list |

## How an agent should explain a finding

Name the finding, cite its weight from /checks/, name the spender, then the fix. Never restate the score as a probability. If provisional is true, say so before the score.

## Two rules

- Never claim to have revoked anything: the agent produces a plan, the wallet signs it.
- Never invent a finding or a weight that is not in the report or the catalogue.

> Status is part of the answer. A partial chain is a qualification on the whole report, not a footnote.

- [mcp.json](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/mcp.json)
- [agent.json](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/agent.json)
- [Finding catalogue](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/checks/)
