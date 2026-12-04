# When a nonce leaks the key

Two signatures over the same nonce, one equation, one leaked key. The maths in plain terms and the wallets that got it wrong.

An ECDSA signature is built from the key, the message hash and a per-message random number called the nonce. Two signatures that reuse the same nonce over different messages give anyone both equations, and the key falls out of them.

## Why it happens

- A broken random source returning the same bytes twice.
- A firmware bug reusing a cached k value.
- A signature scheme where two messages are signed in one flow with one k.

## What you see

Nothing, on the surface. Both signatures verify. The wallet only becomes compromised when someone collects both and solves for the key — and by then the key has been used for months.

## The fix

A new key on a signer whose nonce generation is deterministic (RFC 6979) or hardware-backed. Rotate; there is no repair.

## Related

- [Key & Signature Hygiene](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/key-hygiene/)
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
