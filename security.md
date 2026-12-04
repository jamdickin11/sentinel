# The security model, in plain terms

Sentinel answers a question about a wallet without needing to be trusted with the wallet. The strongest claim here is the smallest: the scan is a read.

## No keys, ever

A scan needs an address. That is all. No seed phrase field, no keystore upload, no signature challenge. If a page claiming to be Sentinel asks for a seed phrase, it is not this model.

## What the wallet connection is for

Connecting a wallet is optional and only unlocks fixes: the page can then build the revocation for you to sign in your own wallet. Disconnecting does not change the report.

## Threat model

| Threat | Mitigation |
|---|---|
| Malicious scanned address | Only public reads; addresses render as text, never executed |
| Phishing clone of the site | Fix links point at the token contract, not an unverified domain |
| Registry poisoning | Spender labels are pinned to checksummed addresses and reviewed |
| Session theft | The address sits in sessionStorage and expires with the tab |

## Data handling

Scans are computed from public chain state. The only thing stored is the address you typed, in this browser session, so a reload keeps the report. Nothing is sold and no analytics profile is built from it.

## Reporting a problem

security.txt carries the contact and the disclosure window. A false negative on a drainer contract is treated as a security bug, not a content bug.

- [security.txt](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/.well-known/security.txt)
- [Risk disclosure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/risk/)
- [Privacy policy](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/privacy/)
