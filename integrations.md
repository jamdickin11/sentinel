# Where it plugs in

Sentinel is a web page and an API, so integration is about where the report is read and where the fix is signed — not about a widget inside another app.

| Context | How it works |
|---|---|
| Browser wallet | connect to build a revoke, sign in the wallet |
| Hardware signer | same, with confirmation on the device |
| Explorer | verify a spender address before revoking |
| Webhook | Guard and Team POST a finding diff to your endpoint |
| Desk workflow | scan before a withdrawal clears, against your own threshold |

## What there is not

- No browser extension.
- No mobile app.
- No custody integration.
- No login beyond a wallet connection for fixes.

> Plain webhooks. A webhook is a signed JSON POST with the finding diff and the registry version. No SDK required.
