# OP Mainnet risk model

Same approval model as Ethereum with a smaller dApp ecosystem, so the registry of known drainers is shorter and easier to keep current.

> Native gas. ETH: 0.005–0.05 gwei plus calldata-priced L1 fee.

## What the scan reads here

Same approval model as Ethereum with a smaller dApp ecosystem, so the registry of known drainers is shorter and easier to keep current.

| Field | Value |
|---|---|
| Chain id | 10 |
| Native token | ETH |
| Permission model | token allowances / operator rights |
| Venues in the registry | Uniswap V3, Velodrome V2 |

## Thin registry, careful reads

OP Mainnet's registry is partial. An unknown spender is flagged but a critical drainer finding needs corroboration, so read the finding text rather than the band.

## Fix cost

0.005–0.05 gwei plus calldata-priced L1 fee. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
