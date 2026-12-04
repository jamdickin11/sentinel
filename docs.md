# Build on the same report the page shows

Three ways in, all read-only by default: the HTTP API, the MCP tools and the raw machine files. The API needs no key for a scan; only watching an address needs a signed session.

- [Quickstart](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/docs/quickstart/) — one curl, one JSON report, no key
- [API reference](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/docs/api/) — endpoints, fields and status codes
- [Agent access](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/docs/agent/) — MCP tools and an agent that can explain a finding
- [Machine files](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/docs/machine-files/) — what each machine file contains and who reads it

## Versioning

The API is v1 and read-only. Field additions are non-breaking; a field removal gets 30 days and a changelog entry. Every report carries the registry version that scored it.

## What an agent may assume

- A finding id is stable for a given address, chain and registry version.
- Weights are published at /checks/ and versioned with the report.
- The report is deterministic: the same address and registry version returns the same findings.

> No key, no custody. Nothing in the API moves funds. A revocation plan is data; the transaction is signed in a wallet.

- [openapi.json](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/openapi.json)
- [agent.json](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/agent.json)
- [mcp.json](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/mcp.json)
