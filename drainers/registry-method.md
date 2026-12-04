# How the registry is built

Verified spender list, reviewed set, confirmation rules, false positives, and why an unknown spender is flagged rather than assumed safe.

The registry has two tiers. Verified contracts are established spenders with public audits and years of use. Reviewed contracts have confirmed drain behaviour, either from a post-mortem or from observed transferFrom patterns against many wallets.

## Confirmation rules

- Verified: audited, deployed 12+ months, no incident report against the address.
- Reviewed drainer: at least three independent post-mortems naming the address, or a repeated pattern across 50+ wallets.
- Removal: an address is demoted if it is patched and a new deployment is verified.

## False positives

A compromised-but-honest protocol can end up on the list. That is intentional: the old deployment still has your approval, so it is still a risk even if the team has moved on.

## An unknown spender

Not on either list means unknown, and unknown is flagged at high weight. Most unknown spenders are fine; the registry's job is to narrow which ones to look at first.

## Related

- [Drainer & Phishing Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/drainers/)
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
