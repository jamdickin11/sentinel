# One request to a report

There is no signup step. A scan is a GET with a chain and an address, and the response is the same JSON the page renders.

The endpoint is live. Until the registry is wired to a chain index in production it answers from the seeded demo generator: findings are chosen deterministically from the address, carry "demo": true, and keep exactly the shape below, so switching to live data changes no client code.

> Scan an address
```bash
curl -s https://sentinel-wallet-risk.example.com/api/scan/ethereum/0x77Eb841f54BE018A384691E9e87757F265761A9A
```
## Response shape

> Abridged response
```json
{
  "address": "0x77Eb…1A9A",
  "chain": "ethereum",
  "score": 54,
  "registry_version": "2026-12-04",
  "findings": [
    {"id": "infinite-token-approvals-active", "severity": "critical", "weight": 30,
     "spender": "0x…", "label": "unknown", "fix": "revoke"}
  ],
  "provisional": false
}
```
## Chain slugs

Use the slug from /networks/: ethereum, solana, bitcoin, bsc, polygon, arbitrum, optimism, base, avalanche, tron, cosmos, starknet. A mismatch between slug and address family returns 422.

## After the first call

Cache the report for the registry version in the response. A revocation changes it; a new registry version invalidates it.

> Rate limits. 60 requests a minute per IP on the free tier. Team raises it and returns the remaining budget in X-RateLimit-Remaining.

- [Full API reference](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/docs/api/)
- [openapi.json](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/openapi.json)
