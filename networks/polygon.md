# Polygon PoS risk model

Sub-cent gas turns revocation into a rounding error, so a stale approval here has no excuse to survive.

> Native gas. POL: 30–60 gwei, still under a cent per revoke.

## What the scan reads here

Sub-cent gas turns revocation into a rounding error, so stale approvals have no excuse to survive here.

| Field | Value |
|---|---|
| Chain id | 137 |
| Native token | POL |
| Permission model | token allowances / operator rights |
| Venues in the registry | QuickSwap, Uniswap V3, Balancer |

## Practically free cleanup

The whole fix list can be run in one sitting for less than a coffee. Polygon reports are the ones people actually clear completely.

## Fix cost

30–60 gwei, still under a cent per revoke. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
