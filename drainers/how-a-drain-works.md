# Anatomy of a drain

The signature, the permit, the approval hook and the transferFrom loop. Four steps that empty a wallet without a password, and where each one can be interrupted.

A drain is not a hack of your wallet. It is a sequence of legitimate calls you authorised, usually by signing one message you did not read.

1. **The lure** — A fake claim page, a mint, an airdrop, a Discord link. The page needs you to connect first.
2. **The signature** — Either a permit (approval by signature, no gas) or a setApprovalForAll, or a plain approve to a spender you have never seen.
3. **The loop** — The drainer calls transferFrom for each token with an allowance, and safeTransferFrom for each collection with an operator right.
4. **The exit** — Assets are swapped to ETH or a stable and bridged out within minutes. Reverting a transaction afterwards changes nothing.

## Where it can be interrupted

Before the signature, by checking the spender against the registry. After it, by revoking the spender — which stops a second drain but not the first if it already ran.

> Permits need no gas. A permit signature costs you nothing and still creates an allowance, so 'it did not ask for gas' is not a safety signal.

## Related

- [Drainer & Phishing Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/drainers/)
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
