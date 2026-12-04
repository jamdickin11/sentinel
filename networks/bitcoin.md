# Bitcoin risk model

No approvals exist. The risk is key hygiene and address reuse — one reused address links every payment you ever received.

> Native gas. BTC: Fee-metered in sat/vB; revocation is not a concept here.

## What the scan reads here

No approvals exist, so the risk is key hygiene and address reuse. One reused address links every payment you ever received.

| Field | Value |
|---|---|
| Chain id | 0 |
| Native token | BTC |
| Permission model | key hygiene only |
| Venues in the registry | Ordinals marketplaces, Lightning |

## What the report covers

Key type, reuse count, change-address discipline and whether the address appears in a public breach set. The fix list is storage and rotation, not revocation.

## Fix cost

Fee-metered in sat/vB; revocation is not a concept here. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
