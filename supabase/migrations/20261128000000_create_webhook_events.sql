-- Ensure the idempotency/event table required by the Midtrans fulfillment RPC exists.
-- Safe to run repeatedly on existing Supabase projects.

CREATE TABLE IF NOT EXISTS public.webhook_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id TEXT NOT NULL,
  transaction_status TEXT NOT NULL,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT webhook_events_order_status_unique UNIQUE (order_id, transaction_status)
);

CREATE INDEX IF NOT EXISTS idx_webhook_events_created_at
  ON public.webhook_events (created_at DESC);

ALTER TABLE public.webhook_events ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.webhook_events FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.webhook_events TO service_role;

-- Reconcile the successful Midtrans order after the table is installed.
-- Run the separate diagnostic/replay query in the deployment instructions only
-- after confirming the matching transaction row and amount.
