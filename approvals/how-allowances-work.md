# What an allowance really is

The allowance model, setApprovalForAll, SPL delegates and authz grants — what each permission can move, and why none of them expire on their own.

An ERC-20 allowance is a number stored per (owner, spender) pair. Any call to transferFrom checks that number and subtracts. It does not care which dApp made the call, only who the spender is.

## The three permission types

| Permission | Family | Can move |
|---|---|---|
| ERC-20 allowance | EVM | Up to the allowance amount of one token |
| Operator approval | EVM (ERC-721/1155) | Every token in a collection |
| SPL delegate | Solana | The balance of one token account |
| Authz grant | Cosmos | Chosen message types, with a spend limit if set |

## None of them expire

There is no timeout on a permission. A 2021 approval to a dApp that shut down in 2022 is still live in 2026, and the contract behind it can still call transferFrom. That is the whole point of an approval, and the whole problem.

> Unlimited by default. Most dApp front-ends ask for 2^256−1 to save you a second transaction. It is the same door, just without a limit on what walks through.

## Related

- [Approval Exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/approvals/)
- [Scan a wallet](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/#scan)
