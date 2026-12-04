# API reference (v1)

Four public reads and one authenticated write. All responses are JSON; all reports include the registry version that produced them.

## GET /api/scan/{chain}/{address}

Returns a full report. 200 with a score and findings; 422 when the address does not match the chain family; 429 over the rate limit.

| Field | Type | Meaning |
|---|---|---|
| score | int | 100 minus weights, floored at 14 |
| findings[] | array | id, severity, weight, spender, label, fix |
| provisional | bool | true when the chain index is lagging |
| registry_version | date | the registry snapshot used |
| chain_label | string | display name of the chain |
| band | string | low, moderate, high or critical band for the score |
| demo | bool | true while the report comes from the seeded demo generator |

## GET /api/report/{id}

A stored report by id. Reports are kept 30 days on the free tier and a year on Team.

## GET /api/registry/{chain}

The spender list for one chain: address, tier (verified or drainer), label and confirmation date. Paged at 500 per request.

## POST /api/watch

Adds an address to monitoring. Needs a signed session and an active Guard or Team plan. Body: chain, address, webhook_url optional.

## Errors

| Code | Meaning |
|---|---|
| 400 | malformed address or slug |
| 401 | no session for /watch |
| 402 | plan limit reached |
| 422 | address family mismatch |
| 429 | rate limited |
| 503 | chain index lagging, report provisional |

- [openapi.json](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/openapi.json)
- [Agent access](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/docs/agent/)
