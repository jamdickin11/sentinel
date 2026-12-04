# Read-only scan, or revoke in a wallet

Two legitimate approaches with different reach. A wallet's own revoke flow is convenient; a read-only scan reaches addresses no wallet is connected to.

| Job | Wallet revoke | Read-only scan |
|---|---|---|
| Wallet you own and can connect | wins — one screen | works, with an extra step |
| Cold wallet or multisig | fails — cannot connect easily | wins |
| Address you do not own | fails | wins |
| Counterparty pre-deposit check | fails | wins |
| Biggest fix list | either — batching by hand | wins — the list is the product |

## Why not both

Use a wallet's revoke for the wallet you keep hot, and this site for everything else. The findings are the same data; only the signing route differs.

## The one thing a read-only scan cannot do

Sign. So the fix flow ends at your wallet, which is the point: nothing here can move an asset without a transaction you approved.
