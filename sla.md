# Service level agreement

Team carries a written availability commitment for the API and the daily re-scan job. The free scan is best-effort.

## Target

99.5% monthly availability of /api/, measured per minute from two independent probes. An outage is three consecutive failed probes.

## Credits

| Monthly availability | Credit |
|---|---|
| below 99.5% | 10% of the month |
| below 99.0% | 25% of the month |
| below 95.0% | 50% of the month |

## Exclusions

Chain RPC outages, a lagging index marked provisional, and maintenance announced 24 hours ahead are excluded.

## Claiming

A claim goes to the contact address within 30 days of the month, with the probe times.
