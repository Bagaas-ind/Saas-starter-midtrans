import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  // Resolve against the request origin and reject external/protocol-relative redirects.
  let safeNext = "/dashboard";
  try {
    const destination = new URL(next, origin);
    if (
      next.startsWith("/") &&
      !next.startsWith("//") &&
      !next.includes("\\") &&
      destination.origin === origin
    ) {
      safeNext = `${destination.pathname}${destination.search}${destination.hash}`;
    }
  } catch {
    // Keep the safe dashboard fallback.
  }

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}${safeNext}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
