# Deployment Smoke Test Checklist

After deploying a release, perform a short verification pass:

- Landing page loads without a runtime error.
- Login and registration can reach the configured Supabase project.
- Authenticated users can open the dashboard.
- Unauthenticated users cannot access protected dashboard routes.
- A Sandbox checkout can be initiated.
- A pending payment does not grant paid access.
- A verified successful payment updates transaction and subscription state.
- The application remains usable on a narrow mobile viewport.

Record failures with the deployment URL, timestamp, affected route, and sanitized error details. Do not record credentials, access tokens, or personal payment data.