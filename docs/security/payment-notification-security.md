# Payment Notification Security

The payment notification endpoint is a security boundary.

- Validate the notification signature using the server-side credential and the provider's documented algorithm.
- Fetch or verify transaction details with the provider when required by the integration.
- Match order ID and gross amount against the expected local order.
- Validate the merchant and environment context.
- Allow only documented status transitions.
- Make processing idempotent so retries cannot grant duplicate entitlements.
- Keep server keys and signature secrets out of client-side code and logs.

Never trust a status, amount, or order ID supplied only by the browser. Follow the current Midtrans documentation when implementing verification.