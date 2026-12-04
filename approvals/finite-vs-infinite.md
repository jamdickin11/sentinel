# Finite or infinite, honestly

Infinite approvals save gas and stack up as permanent risk. The real cost of both, the batch maths, and when a finite allowance is genuinely worse.

Front-ends ask for infinite because a second approval costs gas and interrupts a trade. The user pays later in exposure, and nobody sees that bill until a contract is exploited.

| Choice | Gas | Exposure |
|---|---|---|
| Infinite approval | One approval | Unlimited until revoked, per token, per spender |
| Finite approval | One per top-up | Bounded by what you approved |
| Revoke after use | One per token | Zero standing exposure |

## When finite is worse

For a bot or a repeated trader, a tiny finite allowance means approving every trade and paying 46k gas each time. The exposure saved is real but the cost is not, so the sensible middle is a finite allowance sized to a month of use.

## The batch maths

Twelve revocations in one Multicall share the 21k base cost: roughly 21k + 12×52k instead of 12×73k. On Ethereum that is the difference between a chore and an afternoon.

## Related

- [Approval Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/approvals/)
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
