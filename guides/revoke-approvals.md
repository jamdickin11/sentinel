# Revoke without collateral damage

Revocation is one call per approval. The risk is not the call, it is doing it in the wrong order or batching a token that reverts.

## Procedure

1. **Revoke the drainer spender alone** — One transaction. If it is batched and the batch reverts, the drainer survives.
2. **Revoke operator rights per collection** — setApprovalForAll(false). This does not move the NFTs.
3. **Batch the remaining ERC-20 revocations** — Up to twelve per Multicall, where the chain supports it.
4. **Fall back to 1 wei for tokens that reject zero** — Some old tokens revert on approve(0). One wei is effectively closed.
5. **Confirm on-chain** — Each revoke is a receipt; check the allowance reads zero afterwards, then re-scan.

## What revocation does not do

It does not move assets, cancel pending transactions or un-sign a permit. It closes a future call, not a past one.

## Gas windows

Revoke in a cheap window on expensive chains. A batch at 8 gwei costs a quarter of the same batch at 40.

> Never batch a suspect token. A contract that reverts on approve takes the whole Multicall with it. Test it alone first.

## Questions

**Q: Do I need to connect a wallet?**

A: Yes, for the transaction to be signed. The report itself still does not.

**Q: Can a revoke fail?**

A: Yes — non-standard tokens and tokens with a pause. The fallback is 1 wei, and the report re-flags what remains.

**Q: Does revoking break a dApp?**

A: Only that dApp. It will ask for a fresh approval next time it needs one.

[Guide index](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/guides/) — All twelve guides, in reading order.
