# Secrets Handling

Keep credentials separated by trust boundary.

## Browser-safe configuration

Only values explicitly designed to be public may use the NEXT_PUBLIC_ prefix, such as a Supabase anon key or Midtrans client key.

## Server-only secrets

Keep the Supabase service-role key, Midtrans Server Key, and any webhook signing secret in server-side deployment environment variables. Never import them into client components or return them from API responses.

## Operational hygiene

- Use separate Sandbox and Production credentials.
- Rotate a credential if it is exposed.
- Redact secrets from logs, screenshots, support messages, and commits.
- Review environment-variable changes before redeploying.