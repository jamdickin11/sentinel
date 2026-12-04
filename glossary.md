# Terms, defined once

These definitions are the ones the rest of the site uses. Where a term differs by chain family, the definition says so.

## Approvals and permissions

- **Allowance**: The amount an ERC-20 contract lets a spender move from your balance. Often 2^256−1, which is unlimited in practice.
- **Approval**: The transaction that sets an allowance. Also used loosely for the allowance itself.
- **Operator approval**: setApprovalForAll — one transaction that lets a contract transfer every NFT in a collection.
- **Delegate**: A Solana SPL authority that can move a token account's balance without your signature.
- **Authz grant**: A Cosmos permission that lets another account send chosen message types on your behalf.
- **Revoke**: Set an allowance, operator right or delegate back to zero.
- **Multicall**: One transaction carrying several calls, used to batch revocations and share the base gas.

## Threats

- **Drainer**: A contract that moves approved assets out of wallets, usually after one signature.
- **Drainer registry**: The public list of spender contracts with confirmed drainer behaviour.
- **Phishing airdrop**: A worthless token sent to you whose contract carries an approval hook or a fake claim page.
- **Address poisoning**: A look-alike address inserted into your history so you paste the wrong one.
- **Infinite approval**: An allowance at or near 2^256−1; functionally unlimited.

## Keys and signatures

- **Hot wallet**: A key held on a networked device.
- **Cold storage**: A key that only signs offline, usually on hardware.
- **Seed phrase**: The 12–24 words a key pair is derived from.
- **Nonce**: A per-key counter; reuse across two messages can leak a key.
- **Entropy**: The randomness a key or signature was generated from. Low entropy means guessable.
- **Signature malleability**: An ECDSA property that lets a third party alter signature bytes without invalidating them.

## Exposure and privacy

- **Address reuse**: Receiving to one address repeatedly, which links every payment.
- **Linkage**: Graph edges between addresses, handles and emails that identify one owner.
- **Compartmentalisation**: One address per purpose, so one leak stays local.
- **ENS**: A human-readable name that resolves to an address and can publish social records.

## Scoring

- **Finding**: One public fact with a weight and a fix.
- **Severity**: critical, high, medium or low — a band, not a probability.
- **Risk score**: 100 minus the weight of every finding that fired, floored at 14.
- **Provisional score**: A score produced while a chain index is lagging.
