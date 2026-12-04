# What a fix costs

Every fix is a transaction you pay for. There is no Sentinel fee. The ranges below are the real cost of doing the work, so a fix list can be planned rather than feared.

| Fix | Units | Note |
|---|---|---|
| Revoke one ERC-20 allowance | 46k–58k | varies with the token's storage layout |
| Revoke one NFT operator | 30k–44k | setApprovalForAll(false) |
| Solana delegate revoke | 5k lamports | flat fee; account write lock is the real cost |
| Rotate to a fresh address | 21k–180k | per asset moved |
| Batch 12 revocations | ~655k | instead of ~880k separately |

## When batching pays

On Ethereum, always. On rollups, because the L1 fee prices calldata rather than compute. On cheap chains it is a convenience rather than a saving.

## Never batch these

- A drainer revocation — it must land even if the batch reverts.
- A token that rejects approve(0) — test it alone.
- An operator revoke for a collection you still trade on — the marketplace needs that right.

> Gas is not a fee to us. A $0 plan with a $30 cleanup is still $30 of chain cost. Budget it before you start.

- [Batched revocation](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/approvals/revoke-batching/)
- [Cheapest chains to revoke on](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/rankings/cheapest-chains-to-revoke/)
