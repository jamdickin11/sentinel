# Scan a wallet safely

A scan needs an address and nothing else. This guide is the whole procedure, including the one thing to check before you paste.

## Procedure

1. **Pick the chain first** — A report is written for one chain. If the wallet is multi-chain, scan each chain it holds assets on, worst first.
2. **Copy the address from the wallet** — Not from a block explorer search box and not from history. A look-alike address is the most common paste error.
3. **Paste into the console and scan** — No connection prompt should appear. If a page asks you to connect before showing findings, that is a different model.
4. **Read the score, then the findings** — The score sorts urgency; the findings are the actual work. Never act on the score alone.
5. **Export the .md if you need a record** — Same URL plus .md. Useful before a revocation session, and for a counterparty.

## Why nothing is signed

The scan reads public state: allowances, delegates, grants, known drainer contracts. Every one of those reads is available to anyone with the address, so there is no reason to ask for a signature.

## Scanning an address you do not own

Entirely normal. The report is about the address, not the session. Treasuries, multisigs and counterparties can all be scanned before you send anything to them.

> The one paste check. First four and last four characters, twice. Address poisoning inserts a match at both ends; the middle is where the difference is.

## Questions

**Q: Does scanning cost gas?**

A: No. Gas is only spent when a fix is broadcast.

**Q: Can a scan change the wallet?**

A: No. It is a read of public state.

**Q: What if the chain is not listed?**

A: Scan a listed chain the wallet holds assets on; the permission model is the same within a chain family.

[Guide index](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/guides/) — All twelve guides, in reading order.
