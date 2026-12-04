# Where the line is

What a hot key is exposed to, what cold actually buys, and the pattern that keeps long-term holdings out of signing reach.

A hot wallet signs on a networked device. A cold key only signs offline. The distinction is not about how careful the user is — it is about what a compromise of the device can reach.

| Key | Reachable by malware | Reachable by a phishing signature |
|---|---|---|
| Hot browser wallet | Yes | Yes |
| Mobile hot wallet | Yes, on the phone | Yes |
| Hardware signer | No | Only what you confirm on the device |
| Multisig | Depends per signer | Only with quorum |

## The pattern that works

A hot wallet holds what a week costs. Everything long-term sits behind a cold signer or a multisig, and the hot wallet has approvals only to what it trades with. A drain then costs a week, not a decade.

> Cold is not a browser setting. A hardware signer used as a passkey for a hot flow is hot for that flow. The boundary is which key the signature comes from.

## Related

- [Key & Signature Hygiene](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/key-hygiene/)
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
