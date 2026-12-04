# The hour after a drain

Stop the second drain, revoke everything the drainer touched, move what is left, and why rotating beats cleaning when the key itself is suspect.

1. **Scan first, do not panic-move** — Scan the address to see exactly which spenders hold rights. Moving assets before revoking can hand the drainer the same assets again.
2. **Revoke the drainer spender** — One transaction, alone, before any batch. This is what stops the second drain.
3. **Revoke every other unlimited approval** — A drained wallet is a known target; the rest of its approvals are next.
4. **Move what survives** — To a fresh address, asset by asset. Gas from a source the drainer does not control.
5. **Decide on the key** — If the signature was a permit and the key was never exposed, cleaning is enough. If a seed was typed into a page, rotate.

## What not to do

- Do not reuse the address for anything valuable again.
- Do not accept a 'recovery' service that asks for the seed phrase.
- Do not chase the drainer contract with a new approval.

> The first hour is the second drain. Most losses that follow a drain are not from the same transaction — they are from approvals the drainer never got to yet.

## Related

- [Drainer & Phishing Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/drainers/)
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
