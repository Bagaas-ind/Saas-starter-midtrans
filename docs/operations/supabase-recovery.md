# Supabase Project Recovery

Use this runbook when the Supabase project is paused or temporarily unavailable.

1. Open the correct Supabase project and check its status.
2. If paused, use the dashboard's Resume project action.
3. Wait until the dashboard reports that the project is healthy and online.
4. Confirm the project URL matches NEXT_PUBLIC_SUPABASE_URL in the deployment environment.
5. Test authentication and a read-only application page.
6. Review server logs before changing application code if requests still fail.

Do not create a replacement project or rotate keys as a first response. A paused project can cause browser requests to fail even when the frontend is deployed correctly.

Never share the service-role key or other secrets in screenshots or chat.