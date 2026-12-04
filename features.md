# What the scanner does — and does not

Sentinel is a scanner, a registry and a fix list. It is not a wallet, not a custodian and not a trading terminal. Everything below is either a read of public state or a transaction your own wallet signs.

## Scan and report

- Read-only scan by address — no connection, no signature, no extension.
- Twelve chains, including the three that behave differently: Solana delegates, Cosmos authz grants and Bitcoin key hygiene.
- Risk score with a per-finding weight you can inspect on /checks/.
- Plain-text report at the same URL plus .md, for archiving or for a counterparty.

## Fixes

| Fix | Mechanism | Batching |
|---|---|---|
| Token approval revoke | approve(spender, 0) | Up to 12 per Multicall |
| Finite allowance set | approve(spender, amount) | Per token |
| NFT operator revoke | setApprovalForAll(false) | Per collection |
| Solana delegate revoke | Revoke SPL delegate | Per mint |
| Address rotation | Transfer to a fresh address | Asset by asset |

## Monitoring

On Guard, a watched address is re-scanned daily and diffed against the previous report. Any new approval, new operator right or new drainer interaction alerts before the next scan completes.

## Machine access

The registry is public: agent.json, openapi.json and mcp.json describe the same capability the page does. The API returns the same report the page renders, so an agent and a person see the same facts.

## What it does not do

- It does not hold funds or keys.
- It does not sign anything for you.
- It does not guarantee a contract is safe because it is verified.
- It does not price a portfolio — exposure figures are about permissions, not PnL.
