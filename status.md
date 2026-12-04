# Coverage, per chain, honestly

A scanner is only as good as its index. This page states what is indexed, what is partial and when each source last refreshed, so a score can be read with the right caveat.

| Chain | Approvals | Registry | Refreshed |
|---|---|---|---|
| Ethereum | full | full | daily |
| BNB Smart Chain | full | full | daily |
| Polygon PoS | full | full | daily |
| Arbitrum One | full | full | daily |
| Base | full | full | daily |
| OP Mainnet | full | partial | weekly |
| Avalanche C-Chain | full | partial | weekly |
| Solana | full | partial | weekly |
| Tron | full | partial | weekly |
| Starknet | partial | partial | weekly |
| Cosmos Hub | authz only | partial | weekly |
| Bitcoin | n/a | n/a | daily |

## What partial means

Approvals are complete because they are read from chain state. The registry is partial on chains with fewer verified spender contracts, so an unknown spender there is more likely to be legitimate and less likely to be flagged. A partial chain never produces a critical drainer finding on its own.

## Bitcoin and Cosmos

Bitcoin has no approvals, so the report is key hygiene and address reuse only. Cosmos has no token allowances; the equivalent is an authz grant, and the scan reads those grants directly.

> Incidents. If a chain index lags more than 48 hours, the report says so at the top and the score is marked provisional.
