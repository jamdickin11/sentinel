# Eight wallets, eight orders of work

The scanner is one tool with very different jobs depending on who holds the address. The weight and the fix order change with the job.

- [Your own wallet, years later](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/use-cases/solo-holder/) — The long-standing personal wallet: approvals to dApps that closed, an old delegate, a name attached. What to fix first and what to leave.
- [A treasury under new signers](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/use-cases/dao-treasury/) — A multisig treasury needs a register, not a vibe. Who scans it, what the export proves and how to hand it to a new signer set.
- [A desk that cannot connect](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/use-cases/exchange-desk/) — A withdrawal queue cannot ask customers to connect. Address-only reports before funds clear, with the desk's own threshold on the score.
- [A collector's operator rights](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/use-cases/nft-collection/) — Operator approvals cover a whole collection, including tokens not yet bought. How to find them, revoke per marketplace and keep minting safely.
- [The bot's hot wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/use-cases/trading-bot-wallet/) — A bot wallet needs allowances and nothing else. What to grant finitely, what to keep hot, and how to scan it without stopping the strategy.
- [The farming wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/use-cases/airdrop-farmer/) — Farming wallets carry phishing tokens, unknown spenders and heavy reuse. Which findings matter before a snapshot and which are noise.
- [Cold, but not clean](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/use-cases/hardware-wallet-user/) — A cold address still carries approvals granted before it went cold. What a signer device does not fix, and what the scan flags on a cold wallet.
- [A phone-only wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/use-cases/mobile-first-user/) — Mobile wallets accumulate the same approvals with fewer places to read them. What to check on a phone-only setup and what the fix looks like.

## Why the job changes the order

A treasury with four signers needs the signers scanned before the treasury; a bot wallet needs a weekly diff rather than a one-off report. The findings are the same catalogue; the sequence is not.

## What every case shares

- Read-only. No connection is needed to see a report.
- A finding that does not fire is not proof of absence.
- Every finding names a fix, and every fix is signed by the visitor.
