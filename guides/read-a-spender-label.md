# Read the spender, not the logo

Every finding names the spender. The label is the first thing to verify and the easiest thing to fake.

## Procedure

1. **Read the address, not the name** — The label is a convenience. A clone uses a real brand's name on a different address.
2. **Check the label source** — Registry labels come from a maintained list; a dApp's own label comes from the dApp.
3. **Compare against the venue's own docs** — The contract address in the finding should match the one the venue publishes.
4. **Look for a mismatch in one character** — Cloned addresses match at both ends and differ in the middle.
5. **Revoke against the address you verified** — Never against a name search.

## Where labels come from

A label is attached by the registry from an indexed contract list, or read from a dApp's metadata. Both are fallible; neither is a signature.

## When a label is the whole finding

A spender labelled as a known drainer is the finding. The address is what you revoke; the label only tells you why it matters.

> One character. Before revoking, read the full address twice. A clone differs in the middle, which is where nobody looks.

## Questions

**Q: Can a good contract be labelled wrong?**

A: Yes. Labels are reviewed, not proven. Report a wrong one.

**Q: What if there is no label?**

A: Treat an unlabelled spender by its age and its approvals; an old, unused spender is a candidate for revoking regardless of name.

[Guide index](https://sentinel-wallet-risk.example.comhttps://sentinel-wallet-risk.example.com/guides/) — All twelve guides, in reading order.
