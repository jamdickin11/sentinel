# Cosmos Hub risk model

There are no token approvals. The equivalent risk is an authz grant: a message-level permission given to another account that never expires on its own.

> Native gas. ATOM: ~0.025 ATOM per message, flat.

## What the scan reads here

There are no token approvals. The equivalent risk is an authz grant: a message-level permission given to another account that never expires on its own.

| Field | Value |
|---|---|
| Chain id | 118 |
| Native token | ATOM |
| Permission model | authz grants |
| Venues in the registry | Osmosis (IBC) |

## Grants, not allowances

An authz grant lets another account send chosen message types for you, optionally with a spend limit. The scan reads grants directly and flags unlimited or expired-purpose ones.

## Fix cost

~0.025 ATOM per message, flat. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
