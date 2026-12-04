# Every finding type, and what it costs you

Eleven findings, three severities, one score. Each is a public fact about the address, not a guess. The weight is how much it can move if it is abused.

| Finding | Severity | Weight | Fix |
|---|---|---|---|
| Infinite token approvals active | critical | 30 | Revoke, or set a finite allowance |
| Interaction with a known drainer | critical | 30 | Revoke that spender first |
| Key material in a public breach set | critical | 30 | Rotate address and keys |
| Unlimited NFT operator approval | high | 20 | setApprovalForAll(false) |
| Address deanonymised publicly | high | 20 | Rotate for high-value flow |
| Seed material in a synced folder | high | 20 | Move seed offline |
| Phishing airdrops received | medium | 12 | Never interact; revoke hidden hooks |
| Low-entropy nonce pattern | medium | 12 | New key on a hardware signer |
| No hardware signer detected | medium | 12 | Move long-term holdings to cold |
| Stale approvals over 12 months | medium | 12 | Revoke the batch |
| Heavy address reuse across dApps | low | 6 | Compartmentalise per purpose |

## The eleven, one by one

Each finding below lists what fires it, why it matters and the fix. A finding that does not fire means no indexed source saw it, which is not the same as proof it is absent.

### Infinite token approvals active

Fires when an ERC-20 or TRC-20 allowance of the maximum value is open to a spender with no verified history. An unlimited allowance lets the spender move the whole balance of that token at any time, without another signature from you.

Fix: revoke to zero, or set a finite allowance the size of a normal trade. Weight 30 because it can empty a token balance in one call.

### Interaction with a known drainer

Fires when a spender or a transaction target appears on the reviewed drainer tier of the registry. The contract has already moved somebody's funds, so your exposure is proven rather than theoretical.

Fix: revoke that spender in its own transaction before any batch. Weight 30, and it sorts first in the fix list regardless of amount.

### Key material in a public breach set

Fires on a nonce or signature pattern that matches keys published in a breach corpus. The approval surface is not the problem here; the key is.

Fix: rotate the address and the keys. Revoking only closes the current spenders, so weight stays 30.

### Unlimited NFT operator approval

Fires on setApprovalForAll(true) against a marketplace or any other contract. An operator right covers the whole collection, including tokens you have not bought yet.

Fix: setApprovalForAll(false). Weight 20 — it moves NFTs rather than a balance, and only from that collection.

### Address deanonymised publicly

Fires when a public dataset ties the address to a handle, an email or a named treasury. Once linked, every past and future payment to it is attributable.

Fix: rotate for high-value flow and keep the linked address for public receipts. Weight 20, because it is a privacy loss rather than a spendable one.

### Seed material in a synced folder

Fires when signing habits suggest key material lives in a cloud-synced file or a browser profile rather than offline. A synced keystore is only as strong as the account that syncs it.

Fix: move the seed to paper or steel, and treat the synced copy as a backup only. Weight 20.

### Phishing airdrops received

Fires on tokens in the wallet whose contract is on the phishing tier, or whose claim page asks for a signature. Interacting with a worthless token can hand over an approval.

Fix: do not interact; revoke any hook the token contract holds. Weight 12.

### Low-entropy nonce pattern

Fires on signatures that repeat a nonce or use a padded value across transactions. A repeated nonce is the classic way an ECDSA key is recovered from public signatures.

Fix: sign from a hardware device with a modern firmware, or move holdings to a fresh key. Weight 12.

### No hardware signer detected

Fires when every transaction on the address was signed by a hot wallet. Hot signing is fine for a week's spend and wrong for a holding.

Fix: move long-term holdings to a cold address and scan that one quarterly. Weight 12.

### Stale approvals over 12 months

Fires on approvals older than a year to a spender with no activity since. The dApp is dead; the spending right is not.

Fix: revoke the batch. Weight 12, and these are the entries a batch transaction is built for.

### Heavy address reuse across dApps

Fires when the same address is used across nine or more unrelated dApps, so one compromise reaches all of them. The lowest weight because it is a pattern, not a permission.

Fix: compartmentalise — one address per purpose, funded from a cold one. Weight 6.

## How weights turn into a score

The score starts at 100 and subtracts the weight of every finding that fires. It is floored at 14, so a badly compromised wallet still gets a number rather than a zero. Above 80 means nothing critical fired; under 40 means at least two criticals did.

> A score is not a verdict. Two wallets with the same score can need very different work. Read the findings, not just the number.

## Critical findings

An unlimited approval to a contract that is not in the verified list is the most common way a wallet is emptied without a phishing click. A drainer interaction is worse: the contract has already moved someone's funds. A breach-set match means the key, not the contract, is the problem.

## Why medium findings still matter

Phishing airdrops and stale approvals combine. A token sent to you can carry a hidden approval hook, and a year-old approval to a dead dApp is still a live spending right. Neither empties a wallet alone; together they widen the door.

- [Approval exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/approvals/)
- [Drainer exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/drainers/)
- [Key and signature hygiene](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/key-hygiene/)
- [Address and privacy exposure](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/exposure/)
