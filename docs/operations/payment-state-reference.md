# Payment State Reference

Treat the payment provider's verified transaction status as the source of truth.

| Provider status | Meaning | Entitlement |
| --- | --- | --- |
| pending | Awaiting payment completion | Do not activate |
| settlement | Payment completed | Eligible for activation after validation |
| capture | Card payment captured | Check fraud status before activation |
| deny | Rejected | Do not activate |
| cancel | Cancelled | Do not activate |
| expire | Expired | Do not activate |
| refund / partial_refund | Refunded in full or part | Apply the application's refund policy |

Normalize provider statuses centrally and handle unknown values safely. Never infer a successful payment from a browser redirect or a client-submitted status.