# RF-15 Platform Equivalence Matrix

| Scenario | Web | Mobile | CLI |
|---|---|---|---|
| Challenge requested | pending_verification | pending_verification | pending_verification |
| Code valid | identity_verified | identity_verified | identity_verified |
| Invalid code | validation-error | validation-error | validation-error |
| Attempts exceeded | locked | locked | locked |
| Rate limit exceeded | rate-limited | rate-limited | rate-limited |

All platforms consume the same backend contract and preserve outcome category parity.
