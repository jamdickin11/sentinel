# Cookies and storage

Sentinel sets no cookie at all. Two storage keys exist, both necessary for the product and both local to the tab.

| Key | Type | Purpose | Lifetime |
|---|---|---|---|
| sentinel.wallet | sessionStorage | keeps the report across a reload | until the tab closes |
| sentinel.plan | sessionStorage | remembers an active plan view | until the tab closes |

## Consent

Because both keys are strictly functional and session-scoped, no banner is shown. A cookie-less analytics pass is not run.

## Clearing

Closing the tab clears both. Disconnecting inside the page clears the wallet key immediately.
