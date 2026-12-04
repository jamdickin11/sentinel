# Starknet risk model

Cairo approvals work like ERC-20 allowances, but wallet support for revocation is uneven, so the report links the contract call rather than a button.

> Native gas. STRK: Fractional STRK, very low.

## What the scan reads here

Cairo approvals work like ERC-20 allowances, but wallet support for revocation is uneven, so the report links the contract call rather than a dApp button.

| Field | Value |
|---|---|
| Chain id | 23448594291968334 |
| Native token | STRK |
| Permission model | token allowances / operator rights |
| Venues in the registry | Ekubo, JediSwap |

## Manual revoke

Few Starknet wallets expose a revoke UI. The fix links the approve(spender, 0) call on the token contract so it can be run from any wallet.

## Fix cost

Fractional STRK, very low. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
