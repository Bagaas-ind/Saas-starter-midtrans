# Vercel Environment Configuration Checklist

Verify environment variables in the correct Vercel project and environment (Production, Preview, or Development).

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- NEXT_PUBLIC_MIDTRANS_CLIENT_KEY
- NEXT_PUBLIC_APP_URL
- SUPABASE_SERVICE_ROLE_KEY (server only)
- MIDTRANS_SERVER_KEY (server only)
- MIDTRANS_IS_PRODUCTION
- MIDTRANS_NOTIFICATION_URL (if used by the application)

Use the exact variable names expected by the current source code. Public variables are exposed to browser bundles; server secrets must never use the NEXT_PUBLIC_ prefix.

After changing environment variables, trigger a new deployment so the build receives the updated values. Do not paste secret values into issue reports.