# Explorer check, or a scanner

An explorer is the source of truth and a bad reading tool. It shows the data, not what the data means.

| Job | Explorer | Scanner |
|---|---|---|
| Spender is a known drainer | no label | registry tier and weight |
| Which approval matters most | one row among hundreds | sorted by reachable amount |
| Fix order | none | drainer first, then operators, then batch |
| Cost to clear | unknown | gas range per fix |
| Record of the work | none | dated .md report |

## The manual read trap

An unlimited approval to a contract with no visible activity looks harmless in an explorer. It is the exact profile of an abandoned drainer.
