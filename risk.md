# Risk disclosure

A clean report is not a promise. This page is the full list of what can still go wrong after one.

## Missed exposure

- A spender not yet in the registry (an 'unknown' finding is a flag, not a verdict).
- A partial-coverage chain where the registry is thinner.
- An off-chain permission, such as an exchange API key.
- A permit signed after the scan.

## Failure after a fix

A revocation closes a future call. It does not undo a past one, cancel a pending transaction or cure a leaked key.

## User error

Signing a drainer because a clone site looked right, pasting a look-alike address, or revoking the wrong spender. The report shows spender labels so the last one is checkable.

## What is never insured

There is no compensation fund. Losses are borne by the wallet owner, as they are in any self-custody setup.
