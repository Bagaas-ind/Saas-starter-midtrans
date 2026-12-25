# Payment Webhook Troubleshooting

If a paid order remains pending:

1. Copy the exact order ID from the application.
2. Find the same order in the Midtrans dashboard for the correct environment.
3. Inspect the notification delivery history and response code.
4. Confirm the notification URL points to the deployed webhook route.
5. Inspect server logs for signature, parsing, database, or timeout errors.
6. Compare the provider status with the stored transaction status.

A successful HTTP response from the checkout redirect is not proof that a webhook was processed. Do not manually mark an order paid until the provider's transaction status and notification authenticity have been verified.

Avoid repeatedly creating orders while diagnosing one pending transaction.