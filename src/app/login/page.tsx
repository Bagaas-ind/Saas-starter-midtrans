"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Layers, Loader2, Lock, Mail, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "signup" ? "signup" : "signin";
  const requestedPlan = searchParams.get("plan");
  const checkoutRedirect =
    requestedPlan === "pro" || requestedPlan === "enterprise"
      ? `/?checkout=${requestedPlan}#pricing`
      : "/dashboard";
  const requestedRedirect = searchParams.get("redirectTo");
  // Only accept same-origin relative paths; reject protocol-relative and backslash paths.
  const redirectTo =
    requestedRedirect &&
    requestedRedirect.startsWith("/") &&
    !requestedRedirect.startsWith("//") &&
    !requestedRedirect.includes("\\")
      ? requestedRedirect
      : checkoutRedirect;

  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setLoading(true);

    try {
      const supabase = createClient();

      if (mode === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          throw new Error(signInError.message);
        }

        router.push(redirectTo);
        router.refresh();
      } else {
        const origin = window.location.origin;
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(
              redirectTo
            )}`,
            data: {
              full_name: fullName.trim() || email.split("@")[0],
            },
          },
        });

        if (signUpError) {
          throw new Error(signUpError.message);
        }

        // If email confirmation is disabled in Supabase, user session is immediately active
        if (data.session) {
          router.push(redirectTo);
          router.refresh();
        } else {
          setSuccessMessage(
            "Account created! Check your inbox to confirm your email address before signing in."
          );
        }
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Authentication failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-9">
      <div className="flex flex-col items-center text-center">
        <Link
          href="/"
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm"
        >
          <Layers className="h-6 w-6" />
        </Link>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          {mode === "signin"
            ? "Sign in to access your dashboard and subscription."
            : "Start free and upgrade anytime with Midtrans."}
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="mt-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-medium">
        <button
          type="button"
          onClick={() => {
            setMode("signin");
            setError(null);
            setSuccessMessage(null);
          }}
          className={`rounded-lg py-2 transition ${
            mode === "signin"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError(null);
            setSuccessMessage(null);
          }}
          className={`rounded-lg py-2 transition ${
            mode === "signup"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Create Account
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {mode === "signup" && (
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-slate-700"
            >
              Full Name
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Budi Santoso"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700"
          >
            Email Address
          </label>
          <div className="relative mt-1.5">
            <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <div className="relative mt-1.5">
            <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
            />
          </div>
        </div>

        {error && (
          <div
            className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            role="alert"
          >
            {error}
          </div>
        )}

        {successMessage && (
          <div
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700"
            role="status"
          >
            {successMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>
                {mode === "signin" ? "Signing in..." : "Creating account..."}
              </span>
            </>
          ) : (
            <span>{mode === "signin" ? "Sign In" : "Create Account"}</span>
          )}
        </button>
      </form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f6f7fb] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_30px_100px_rgba(15,23,42,0.08)] lg:grid-cols-[1fr_0.92fr]">
        <section className="flex flex-col px-5 py-7 sm:px-10 lg:px-14 lg:py-10">
          <Link href="/" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <div className="flex flex-1 flex-col items-center justify-center py-10">
            <Suspense
              fallback={
                <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Loading authentication...
                </div>
              }
            >
              <LoginForm />
            </Suspense>
          </div>
          <p className="text-center text-xs text-slate-400">Secure access powered by Supabase Auth</p>
        </section>

        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#111114] p-10 text-white lg:flex xl:p-14">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="relative z-10 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-white"><Layers className="h-5 w-5" /></span>
            <span className="text-lg font-extrabold tracking-tight">saas-starter<span className="text-indigo-400">.</span></span>
          </div>
          <div className="relative z-10 my-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-300">Build on a solid foundation</p>
            <h2 className="mt-5 max-w-lg text-4xl font-black leading-[1.08] tracking-[-0.05em] xl:text-5xl">Your next product starts with the right foundation.</h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-zinc-400">Authentication, protected data, subscriptions, and Midtrans checkout come together in one practical starter.</p>
            <div className="mt-10 space-y-4">
              {[
                ["01", "Secure authentication", "Supabase SSR sessions and protected routes."],
                ["02", "Subscription management", "Plan access and billing history in one place."],
                ["03", "Local payment experience", "Midtrans Snap with Indonesian payment methods."],
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-4 border-t border-white/10 pt-4">
                  <span className="font-mono text-xs font-bold text-indigo-300">{number}</span>
                  <div><p className="text-sm font-bold text-white">{title}</p><p className="mt-1 text-xs leading-5 text-zinc-500">{description}</p></div>
                </div>
              ))}
            </div>
          </div>
          <p className="relative z-10 text-xs text-zinc-600">A clean starting point for your next SaaS.</p>
        </aside>
      </div>
    </main>
  );
}
