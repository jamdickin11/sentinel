# Size an allowance to the job

An infinite approval is a convenience with an unbounded blast radius. A finite one is the same convenience with a number on it.

## Procedure

1. **Size to the period, not the balance** — A week of trading, a month of subscriptions. Round up, never to the full balance.
2. **Use the token's approve with an amount** — The standard call with a non-maximum uint. Some venues offer it in their own UI.
3. **Re-approve on top-up** — The top-up is one transaction, cheaper than the loss it bounds.
4. **Watch for venues that only take max** — A few routers require it; note which, and treat those as infinite findings.
5. **Scan after any new venue** — A new infinite approval is a new finding, whichever venue it is.

## When infinite is right

A router you use weekly, on a wallet holding a week's float. The exposure is bounded by the float, not the allowance.

## When finite is clearly better

A wallet holding a treasury, a venue used once, and any contract newer than a year. Those are the cases where max-uint is a mistake.

> The number is the protection. Finite only helps if it is close to what the job needs. An allowance of ten times the float is infinite with extra steps.

## Questions

**Q: Does a finite allowance cost more gas?**

A: Marginally, and only on the approve. Revoking costs the same either way.

**Q: Can a finite allowance be raised later?**

A: Yes, by approving again. The new amount replaces the old.

[Guide index](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/guides/) — All twelve guides, in reading order.
