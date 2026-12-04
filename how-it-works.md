# From an address to a fix list

The interesting part of a scanner is not the score, it is the chain of evidence underneath it. Every number here is traceable to a public read.

A scan starts with the address and the chain. The chain family decides which reads run: an ERC-20 allowance read on Ethereum, an SPL delegate read on Solana, an authz grant read on Cosmos, key hygiene only on Bitcoin.

## Evidence, then weight

Findings are facts. An unlimited allowance to an unknown spender is a fact; the weight of 30 is our judgement of what it can move. Keeping them separate means a score can be recalculated when weights change without the report becoming wrong.

## Why not connect first

Connect-first scanners cannot scan the wallet you do not want to connect, and cannot scan a wallet you do not own. Address-only scanning covers cold wallets, multisigs and counterparties, and it removes the habit of approving a connection before you know why.

## The fix list

Each finding maps to exactly one fix, chosen for what it removes. An operator approval is revoked, not the collection moved. A drainer spender is revoked before anything else. Linkage gets rotation, because linkage cannot be revoked.

## Scoring limits

The score ranks need; it is not a probability model. It says which address needs work sooner, not how much money you will lose.

> Same structure every time. Findings that fire come from live state; the copy you read is fixed for every wallet, so two reports are comparable.

- [What the scan checks](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/scanner/)
- [All finding types](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/checks/)
- [Scan an address](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
