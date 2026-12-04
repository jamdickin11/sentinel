# Neighbours, not rivals

Most wallet-risk tools solve one part of the problem well. None of them solves the whole one, and the honest answer to most of them is that you should use both.

- [Revoke.cash](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/alternatives/revoke-cash/) — Revoke.cash is the revocation UI. It shows allowances per token and clears them. Sentinel scores an address before you revoke, so the batch has an order.
- [Etherscan approval checker](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/alternatives/etherscan-approval-checker/) — An explorer lists token allowances for one address on one chain. It is authoritative for that chain and silent about everything else.
- [Transaction-warning scanners](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/alternatives/blockaid-detectors/) — A warning scanner judges a signature as you are about to sign it. It protects the moment. Sentinel judges the standing state before the moment arrives.
- [Wallet approval tabs](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/alternatives/wallet-native-scanners/) — A wallet can list its approvals, usually one chain at a time and only for the tokens it holds. That view is convenient and incomplete.
- [Manual explorer reading](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/alternatives/manual-checklist/) — A careful person can find every approval with a block explorer and a spreadsheet. It takes hours and one missed contract is enough.

## The five questions a tool can answer

- What is granted right now?
- Is any of it hostile?
- What should I fix first?
- Is the key itself suspect?
- Will this signature be safe?

## Where Sentinel sits

Sentinel answers the first three across twelve chains, adds the fourth, and leaves the fifth to the tools inside a signature flow. That is deliberate: a warning that fires at signing time cannot tell you what fired last year.
