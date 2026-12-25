# Midtrans Sandbox Payment Verification

Use this checklist when testing a paid plan. Sandbox transactions do not move real money, but they must still follow the same server-side confirmation flow as production.

## Before testing

- Confirm that the Midtrans account and credentials are in **Sandbox** mode.
- Confirm that the application uses the matching Sandbox Client Key and Server Key.
- Keep `MIDTRANS_IS_PRODUCTION=false` for Sandbox.
- Configure the Midtrans Payment Notification URL to the deployed `/api/payment/webhook` endpoint.
- Never expose Server Keys, Signature Secret Keys, or Supabase service-role keys in browser code, screenshots, or chat.

## Verify a payment

1. Sign in and create one paid-plan checkout.
2. Record the order ID and expected gross amount.
3. Complete the checkout using Midtrans' official Sandbox test credentials and instructions.
4. Check the transaction in the Midtrans Sandbox dashboard.
5. Check the webhook delivery history and confirm the notification reached the application's webhook endpoint successfully.
6. Recheck the SaaS transaction history and subscription after the webhook has been processed.

## Interpret the result

| Result | Meaning | Expected application behavior |
| --- | --- | --- |
| `pending` | Payment has not been completed or confirmed. | Keep the transaction pending; do not grant the paid entitlement. |
| `settlement` | Payment completed successfully. | Mark the transaction paid and grant the entitlement after validating the notification. |
| `capture` with `fraud_status=accept` | Card payment captured and accepted. | Mark the transaction paid and grant the entitlement after validating the notification. |
| `deny`, `cancel`, or `expire` | Payment was rejected, cancelled, or expired. | Do not grant the paid entitlement. |

## Important: browser return is not payment confirmation

A customer can return to the application after leaving the Midtrans checkout even when the payment is still pending or has failed. A browser redirect or a generic “Payment received” message is **not proof** that the payment succeeded.

The application must grant or update a subscription only after the server receives and validates a genuine Midtrans notification (including its signature) and successfully processes the transaction. If the browser displays a success message while the Midtrans dashboard still shows `pending`, treat the payment as unconfirmed and investigate the return-page messaging and webhook processing.

## When a transaction remains pending

- Do not create repeated test orders until the existing order has been checked.
- Compare the order ID and gross amount in Midtrans and the application.
- Review Midtrans notification delivery history and the webhook response.
- Check server logs and database transaction state.
- If a notification failed, use Midtrans' supported retry or status-check flow; do not manually mark the order paid without verifying the provider's transaction status.

For test-card details and current Sandbox behavior, follow the [official Midtrans Sandbox payment testing guide](https://docs.midtrans.com/docs/testing-payment-on-sandbox).
