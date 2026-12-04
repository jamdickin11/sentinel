# Three addresses, three jobs

One address for everything means every leak reaches everything. Compartments make each exposure local, at the cost of a little admin.

## Procedure

1. **Name the three jobs** — Hold, spend, identity — and add a fourth for anything counterparty-facing.
2. **Fund along the chain, not across** — Cold funds hot; hot funds spend. Two transfers, never a triangle.
3. **Keep approvals inside the spend address** — dApps only ever touch the compartment that holds a week's float.
4. **Publish only the identity address** — Names, handles and POAPs live there, with nothing long-term on it.
5. **Rotate a compartment when it leaks** — The others stay, and the leak stays inside the one that failed.

## What linkage defeats

A payment between compartments is an edge. Fund cold-to-hot and the graph only ever points one way, so a hot leak does not reach the cold balance.

## The fourth compartment

Counterparty-facing addresses are the ones that get published by somebody else. Keep them separate and near-empty.

> Edges point one way. Cold funds hot, hot funds spend. A transfer back up the chain is a link from the exposed address to the safe one.

## Questions

**Q: Is three addresses too many to manage?**

A: It is three scans a quarter and one funding schedule. Less work than one address with everything on it.

**Q: Can compartments share a seed?**

A: Yes, unless the reason for the split is a suspect key.

[Guide index](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/guides/) — All twelve guides, in reading order.
