# Read a permit, then sign

A permit is an approval disguised as a message. It costs no gas, which is exactly why it is the drainer's preferred delivery.

## Procedure

1. **Identify the type** — Permit (EIP-2612), permit2, or a marketplace signature. Each grants a different right.
2. **Read the spender** — The contract that may move the tokens. Unfamiliar means stop.
3. **Read the value and the deadline** — value is the amount; deadline is how long the right survives. Long deadlines on unfamiliar spenders are the pattern to reject.
4. **Check the domain** — The chain id and verifying contract in the message must match the token you think you are approving.
5. **Confirm on the device screen** — The signer device shows the message; the screen is the last place a mismatch is visible.

## Why permits are popular with drainers

No gas, no revoke habit, and a signature that looks like a login. A permit granted in a phishing page survives until its deadline or a revoke.

## What a permit cannot do

It cannot move tokens the wallet does not hold, and it is bounded by its deadline. A short deadline on a new spender is the cheap insurance.

> A signature is not a login. If a page says sign to continue, it is asking for a right, not proof of identity. Read the fields first.

## Questions

**Q: Can I revoke a permit?**

A: Yes, once it is on chain — it appears as an allowance like any other. Before it is broadcast there is nothing to revoke.

**Q: Is permit2 safe?**

A: The standard is well audited; the spender it names is the variable that matters.

[Guide index](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/guides/) — All twelve guides, in reading order.
