# Ethereum risk model

Every ERC-20 approval is a standing spending right, and every expired dApp still holds one. This is the chain with the deepest approval surface in DeFi.

> Native gas. ETH: 21 gwei median, 150k+ gas to revoke 3 approvals separately; batch it.

## What the scan reads here

The chain with the deepest approval surface: every ERC-20 approval is a standing spending right, and every expired dApp still holds one. Highest gas, so revocations are best batched.

| Field | Value |
|---|---|
| Chain id | 1 |
| Native token | ETH |
| Permission model | token allowances / operator rights |
| Venues in the registry | Uniswap V3, Uniswap V2, Curve, Balancer |

## Why Ethereum is first in the catalogue

The most capital, the most contracts and the most approvals per wallet. It is also where revocation costs the most, which is why stale approvals survive here longest.

## Fix cost

21 gwei median, 150k+ gas to revoke 3 approvals separately; batch it. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
