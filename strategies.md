# Four ways a wallet gets emptied or exposed

Every finding belongs to one of four families. Three cost money when abused; the fourth costs anonymity and cannot be revoked. Each family has a hub and three detail pages.

- [🔑 Approval Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/approvals/) — An approval is a spending right you gave away and forgot. This family is about finding every one, ranking it by what it can move, and closing the ones nobody needs.
- [🎣 Drainer & Phishing Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/drainers/) — A drainer is the contract that does the taking; a phishing airdrop is the bait that gets you to sign. This family is about recognising both and cleaning up after either.
- [🧬 Key & Signature Hygiene](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/key-hygiene/) — Most wallets are lost to approvals, not bad keys. But the keys that are weak fail completely, and nothing about the interface tells you which kind you hold.
- [🕵️ Address & Privacy Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/exposure/) — Approvals cost money when abused. Linkage costs anonymity the moment it is published, and it cannot be revoked — only abandoned by rotating.

## Why the families are separate

They have different fixes and different urgency. A drainer needs a revocation in minutes; linkage needs a rotation whenever convenient. Mixing them into one pile makes the urgent work look like the whole job.

## Weights by family

| Family | Critical | High | Medium | Low |
|---|---|---|---|---|
| Approval exposure | 2 | 1 | 1 | 0 |
| Drainer and phishing | 2 | 0 | 1 | 0 |
| Key hygiene | 1 | 1 | 2 | 0 |
| Address and privacy | 0 | 1 | 0 | 1 |

> A fund wallet with no findings is still exposed. Zero findings means no known risk fired, not that the wallet is safe forever. Re-scan after every new dApp.

[Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan) — Scan an address to see which families fire.
