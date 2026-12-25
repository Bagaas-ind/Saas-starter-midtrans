# Subscription Activation Checklist

A paid subscription should become active only after the server has verified a successful provider payment.

Verify the complete chain:

1. The local order exists with the expected plan and amount.
2. The provider reports a successful status (settlement, or accepted capture where applicable).
3. The notification signature and order details are validated.
4. The webhook updates the transaction record.
5. The subscription record is activated with the correct plan and billing period.
6. Reprocessing the same notification does not create duplicate activation.
7. The dashboard reflects the persisted subscription state.

A return-page banner such as Payment received is informational only. It must not independently grant access.