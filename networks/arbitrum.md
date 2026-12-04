# Arbitrum One risk model

Approval risk is identical to Ethereum; the L1 data fee makes batch revocation cheaper than one transaction per token.

> Native gas. ETH: 0.02–0.1 gwei execution plus calldata-priced L1 fee.

## What the scan reads here

Approval risk is identical to Ethereum; the L1 data fee makes batch revocation cheaper than one transaction per token.

| Field | Value |
|---|---|
| Chain id | 42161 |
| Native token | ETH |
| Permission model | token allowances / operator rights |
| Venues in the registry | Uniswap V3, Camelot V3 |

## Calldata is the cost

On Arbitrum the L1 component prices bytes, not compute, so twelve revocations in one call is materially cheaper than twelve calls. Batch by default.

## Fix cost

0.02–0.1 gwei execution plus calldata-priced L1 fee. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
