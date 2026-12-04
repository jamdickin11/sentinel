# Chains

Twelve chains, four different permission models. A report is written for the model the chain actually uses, not one generic template stretched over all of them.

| Chain | Native token | Permission model |
|---|---|---|
| Ethereum | ETH | approvals |
| Solana | SOL | approvals |
| Bitcoin | BTC | key hygiene |
| BNB Smart Chain | BNB | approvals |
| Polygon PoS | POL | approvals |
| Arbitrum One | ETH | approvals |
| OP Mainnet | ETH | approvals |
| Base | ETH | approvals |
| Avalanche C-Chain | AVAX | approvals |
| Tron | TRX | approvals |
| Cosmos Hub | ATOM | authz grants |
| Starknet | STRK | approvals |

- [Ethereum](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/ethereum/) — The chain with the deepest approval surface: every ERC-20 approval is a standing spending right, and every expired dApp still holds one. Highest gas, so revocations are best batched.
- [Solana](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/solana/) — Approvals here are delegated token authorities on an SPL account, not contract allowances. A single malicious delegate can drain a mint without a transaction from you.
- [Bitcoin](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/bitcoin/) — No approvals exist, so the risk is key hygiene and address reuse. One reused address links every payment you ever received.
- [BNB Smart Chain](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/bsc/) — Cheap gas and a large retail flow base make it the preferred chain for approval-drainer scams; most signed approvals here are never revoked.
- [Polygon PoS](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/polygon/) — Sub-cent gas turns revocation into a rounding error, so stale approvals have no excuse to survive here.
- [Arbitrum One](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/arbitrum/) — Approval risk is identical to Ethereum; the L1 data fee makes batch revocation cheaper than one transaction per token.
- [OP Mainnet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/optimism/) — Same approval model as Ethereum with a smaller dApp ecosystem, so the registry of known drainers is shorter and easier to keep current.
- [Base](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/base/) — Retail-heavy flow and fast blocks; phishing airdrops arrive faster than users revoke, and gas is low enough to fix that immediately.
- [Avalanche C-Chain](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/avalanche/) — Concentrated liquidity in a handful of assets, so a single unlimited approval on a top pair carries most of the exposure.
- [Tron](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/tron/) — TRC-20 approvals behave exactly like ERC-20 ones and are the main drainer vector here; energy costs make batch revocation the affordable route.
- [Cosmos Hub](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/cosmos/) — There are no token approvals. The equivalent risk is an authz grant: a message-level permission given to another account that never expires on its own.
- [Starknet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/networks/starknet/) — Cairo approvals work like ERC-20 allowances, but wallet support for revocation is uneven, so the report links the contract call rather than a dApp button.

## Gas decides the fix order

Where revocation is cheap, the whole list can go at once. Where it is expensive, the batch earns its keep. Where there is nothing to revoke, the fix is storage or rotation.

> Coverage honesty. Registry depth differs by chain. /status/ says which chains are partial and marks a provisional score when one is.

- [Coverage status](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/status/)
- [What a scan checks](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/scanner/)
