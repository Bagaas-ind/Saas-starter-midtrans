# Sandbox Payment Test Plan

Run these checks only with Midtrans Sandbox credentials and test payment instruments.

## Test cases

- A completed payment produces a verified success notification.
- A pending payment does not activate a paid plan.
- A denied payment does not activate a paid plan.
- A cancelled or expired payment remains non-paid.
- Re-delivery of the same notification does not duplicate subscription effects.
- A notification for an unknown order is rejected or safely ignored.
- A notification with an invalid signature cannot change payment state.

For each case, record the order ID, provider status, webhook response, stored transaction status, and resulting subscription state. Use the official Midtrans Sandbox guide for current test credentials and flows.