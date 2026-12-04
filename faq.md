# Questions people actually ask

42 questions, grouped as they come up: how the scan works, what a finding means, how to fix it, what a plan changes and what is stored. No marketing answers.

**Q: Is the scan really free?**

A: Yes. One address, one full report, all chains, no wallet and no card.

**Q: Do I have to connect a wallet?**

A: No. Connecting only unlocks building a revocation transaction. The report itself needs only the address.

**Q: Do you ask for a seed phrase?**

A: Never. There is no seed field anywhere in the product.

**Q: Is it a wallet?**

A: No. Sentinel holds nothing and signs nothing.

**Q: Can it move my funds?**

A: Only through a transaction your own wallet signs after you press a fix.

**Q: What is a risk score?**

A: 100 minus the weights of the findings that fired, floored at 14. A ranking device, not a probability.

**Q: Why is the floor 14?**

A: So a badly exposed wallet still has a number instead of a zero. A zero would read as hopeless, which it rarely is.

**Q: What is a critical finding?**

A: One that can empty a balance: an unlimited approval to an unknown spender, a drainer interaction, or a key in a breach set.

**Q: Which chains are supported?**

A: Twelve: Ethereum, Solana, Bitcoin, BNB Smart Chain, Polygon, Arbitrum, Optimism, Base, Avalanche, Tron, Cosmos Hub and Starknet.

**Q: Does Bitcoin have approvals?**

A: No. The Bitcoin report is key hygiene and address reuse only.

**Q: What is a Cosmos authz grant?**

A: The closest thing to an approval on Cosmos: a message-level permission for another account. It never expires on its own.

**Q: What is a Solana delegate?**

A: An authority on an SPL token account that can move its balance without your signature.

**Q: How long does a scan take?**

A: Under two seconds on an indexed chain. A partial chain may take longer and mark the score provisional.

**Q: Why is a score provisional?**

A: The chain's registry index is lagging more than 48 hours, so a missing finding is more likely.

**Q: Can I scan an address I do not own?**

A: Yes. Treasury, multisig, counterparty — the report is about the address, not the session.

**Q: Can I scan a cold wallet?**

A: Yes, and that is a good use: a cold address should have zero approvals and that is checkable.

**Q: Does a scan change anything?**

A: No. It is a read of public state.

**Q: How often should I scan?**

A: After any new dApp, and monthly on a wallet with approvals out.

**Q: What does revoking cost?**

A: Gas, paid to the chain, not to Sentinel. Ranges are on /scan-costs/.

**Q: Can revocation be batched?**

A: Up to twelve per Multicall where the chain supports it. A drainer revocation should go alone first.

**Q: What if a token rejects approve(0)?**

A: Use approve(spender, 1). One wei is effectively closed.

**Q: Does revoking break a dApp?**

A: Only that dApp, and only until it asks for a fresh approval.

**Q: Do you revoke for me?**

A: No. The page builds it; your wallet signs it.

**Q: After a drain, what first?**

A: Revoke the drainer spender in its own transaction, before moving anything.

**Q: Should I rotate after a drain?**

A: If a seed was typed into a page, yes. If it was a single approval, revoking may be enough.

**Q: What is address poisoning?**

A: A look-alike address inserted into your history so you paste the wrong one. Check the middle characters.

**Q: What is a phishing airdrop?**

A: A worthless token sent to you whose contract carries an approval hook or a fake claim page.

**Q: How is the registry built?**

A: Two tiers: verified contracts with audits and history, and reviewed drainers with corroborated incidents.

**Q: Is an unknown spender safe?**

A: Unknown, not unsafe. It is flagged at high weight so you look at it first.

**Q: How do I dispute a registry label?**

A: Send the address and your evidence to the contact address. Disputes are answered with the confirmation evidence used.

**Q: What is Guard?**

A: $19 a month to watch five addresses daily, with alerts on any new exposure.

**Q: What is Team?**

A: $79 a month for unlimited addresses, API access, audit export and multisig checks.

**Q: Do plans need a wallet?**

A: Only to pay. The scan never does.

**Q: How is a plan fulfilled?**

A: Manually: an address is added to monitoring within one business day after the payment confirms.

**Q: Can I pay in crypto?**

A: Yes — ETH, BNB, POL, SOL, USDT or USDC.

**Q: Can I cancel any time?**

A: Yes. The plan runs to the end of the paid month.

**Q: Do you set cookies?**

A: No cookie at all. Two sessionStorage keys, both functional.

**Q: Is there an API?**

A: Yes, read-only and keyless for scans. Watch needs a signed session.

**Q: Can an agent use it?**

A: Yes, through the MCP tools. See /docs/agent/.

**Q: Is there a .md version of every page?**

A: Yes, at the same URL plus .md.

**Q: Does a clean report mean safe?**

A: It means no indexed risk fired. Read the limits on /risk/ before treating it as safe.

**Q: Who is behind it?**

A: Sentinel Labs, a small team that runs self-custody wallets and got tired of connect-first scanners.

## Still stuck

Read /risk/ for the limits and /checks/ for what each finding means, then send a question with the report link.

[Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan) — Scan an address to see the report structure.
