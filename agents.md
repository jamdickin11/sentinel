# Sentinel for agents

An agent can scan, diff a report and draft a fix plan. What it cannot do is sign — so every claim it makes is about data, not about work completed.

## Read surfaces

- /api/scan/{chain}/{address} for a full report.
- /api/registry/{chain} for the spender list with tiers.
- /agent.json, /openapi.json and /mcp.json for capability discovery.

## Citation rules

Cite the address, the chain, the finding id and the registry version. Say 'provisional' before the score when the flag is set. Never convert a score into a probability.

## Two forbidden claims

- 'I revoked your approvals' — the wallet did, after the agent produced the plan.
- 'Your wallet is safe' — only that no indexed finding fired.

> Diff, do not restate. The useful agent behaviour is comparing two registry versions of the same address and listing what newly fired.

- [Agent docs](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/docs/agent/)
- [mcp.json](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/mcp.json)
