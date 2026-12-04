# What happens when you scan an address

A scan is a read-only walk over public state for one address. It never asks for a signature, never connects a wallet and never touches a key. The output is a score, a finding list and a fix for each finding.

You scan from the console on the home page: pick a chain, paste an address, and the scan runs against a public index of approvals and the drainer registry. Nothing about your session is stored server-side.

## The six phases

1. **Address validation** — Checksum, prefix and chain-family check. A Solana public key on the Ethereum tab is rejected before any call is made.
2. **Approval discovery** — Reads ERC-20 allowances, NFT operator approvals, SPL delegates or Cosmos authz grants, depending on the chain family.
3. **Registry match** — Every spender contract is compared against the public drainer registry and the verified-contract list. Unknown spenders are flagged, not assumed safe.
4. **Signature and key heuristics** — Nonce reuse, low-entropy signatures, hot-wallet-only history, and whether the address ever appeared in a public breach set.
5. **Linkage pass** — Public datasets and on-chain graph edges that tie the address to a handle, an email or nine-plus dApps.
6. **Scoring and fix list** — Findings are weighted by what they can actually move, subtracted from 100, and turned into one fix per finding.

## What the scan cannot see

- Unbroadcast transactions and anything in a wallet's local queue.
- Off-chain permissions such as exchange API keys or a hosted-custody login.
- Whether a seed phrase is on paper — only whether it sits in a synced folder.
- Approvals on chains without a public index yet; the report says so at the top.

> Read-only is the point. A scanner that asks you to connect first cannot help the wallet you are afraid to connect. Sentinel scans by address alone.

## After the report

Every finding carries a fix. Most are revocations you broadcast from your own wallet, batched up to twelve per transaction where the chain supports multicall. Rotation to a fresh address is offered where the exposure is structural rather than a single approval.

- [All 11 finding types](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/checks/) — what each one means and how it is weighted
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
- [Coverage per chain](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/status/)
