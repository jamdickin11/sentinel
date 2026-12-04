# Solana risk model

Approvals are delegated token authorities on an SPL account. One malicious delegate can drain a mint without a transaction from you.

> Native gas. SOL: 5k lamports per signature, effectively flat.

## What the scan reads here

Approvals here are delegated token authorities on an SPL account, not contract allowances. A single malicious delegate can drain a mint without a transaction from you.

| Field | Value |
|---|---|
| Chain id | 101 |
| Native token | SOL |
| Permission model | token allowances / operator rights |
| Venues in the registry | Jupiter, Raydium, Orca |

## The delegate model

There is no setApprovalForAll equivalent. Each token account carries its own delegate and delegated amount, and a revoke is per mint. The scan reads delegates directly and flags any that are not a known venue authority.

## Fix cost

5k lamports per signature, effectively flat. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
