# Tron risk model

TRC-20 approvals behave exactly like ERC-20 ones and are the main drainer vector here; energy costs make batch revocation the affordable route.

> Native gas. TRX: Energy + bandwidth, metered per contract call.

## What the scan reads here

TRC-20 approvals behave exactly like ERC-20 ones and are the main drainer vector here; energy costs make batch revocation the affordable route.

| Field | Value |
|---|---|
| Chain id | 728126428 |
| Native token | TRX |
| Permission model | token allowances / operator rights |
| Venues in the registry | SunSwap V2 |

## Energy changes the maths

A revocation burns energy, which is staked or burned in TRX. Batching shares the base call cost but not the energy per approval, so run fixes when energy is staked.

## Fix cost

Energy + bandwidth, metered per contract call. Batched revocation shares the base call; see /scan-costs/ for units per fix.

- [All chains](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
