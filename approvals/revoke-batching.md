# Batch revocation, per chain

The Multicall pattern, the gas per revocation on each chain, the tokens that reject zero, and the order to revoke in when a drainer is involved.

Revocation is one call per approval either way; batching only shares the base cost. It matters most where gas is expensive and least where it is a rounding error.

| Chain | Separate | Batched |
|---|---|---|
| Ethereum | ~880k gas | ~655k gas |
| Arbitrum One | ~880k gas + L1 | ~655k gas + L1 |
| Polygon PoS | ~880k gas | ~655k gas |
| Base | ~880k gas | ~655k gas |

## Order matters

If a drainer is involved, revoke that spender first, in its own transaction. A batch that reverts because one token is odd takes the drainer revocation down with it.

## Tokens that reject zero

A handful of old tokens revert on approve(spender, 0). The fallback is approve(spender, 1), which leaves 1 wei of exposure — effectively closed.

- [Gas per revocation](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/scan-costs/)
- [After a drain](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/drainers/after-a-drain/)

## Related

- [Approval Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/approvals/)
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
