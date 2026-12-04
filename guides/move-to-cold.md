# Move holdings to cold

Cold storage is a key boundary, not a browser setting. Done badly it adds a new hot approval to a supposedly cold address.

## Procedure

1. **Buy from the vendor, not a marketplace** — A second-hand signer can arrive with a seed someone else knows.
2. **Generate the seed on the device** — Never import a seed you typed somewhere else.
3. **Receive a test amount** — Confirm the address and the derivation path on the device screen, not the computer's.
4. **Move in tranches** — Small first, confirm, then the balance.
5. **Keep the cold address approval-free** — No dApp connections, no permit signatures. Receives and sends only.

## What cold protects

Malware on a networked machine cannot reach an offline key. It also makes a phishing signature visible on the device screen before you confirm.

## What it does not

A blind signature confirmed on autopilot is still blind. And a cold address connected to a dApp to 'check something' is hot for that session.

## Questions

**Q: Is a multisig cold?**

A: Each signer's key can be, and the quorum is the point. A multisig with hot signers is hot.

**Q: What about the seed backup?**

A: Metal in two locations beats paper in one. See /key-hygiene/seed-storage/.

[Guide index](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/guides/) — All twelve guides, in reading order.
