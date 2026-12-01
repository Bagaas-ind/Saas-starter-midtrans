import Link from "next/link";
import {
  ArrowRight,
  Check,
  CreditCard,
  Database,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { CheckoutButton } from "@/components/CheckoutButton";

import type { Plan, PlanTier } from "@/types/database";

const FALLBACK_PLANS: Plan[] = [
  {
    id: "free",
    name: "Starter Free",
    description: "For solo builders validating ideas and testing core workflows.",
    price_idr: 0,
    features: [
      "Up to 3 active projects",
      "Community support",
      "Basic analytics dashboard",
      "Standard API rate limits",
    ],
    is_popular: false,
    created_at: "",
  },
  {
    id: "pro",
    name: "Pro Builder",
    description: "Everything you need to launch and monetize your SaaS fast.",
    price_idr: 149000,
    features: [
      "Unlimited active projects",
      "Priority email & chat support",
      "Advanced revenue & usage analytics",
      "Custom webhook integrations",
      "Higher API rate limits",
    ],
    is_popular: true,
    created_at: "",
  },
  {
    id: "enterprise",
    name: "Scale Team",
    description: "Dedicated infrastructure and controls for growing teams.",
    price_idr: 499000,
    features: [
      "Everything in Pro Builder",
      "Unlimited team members",
      "99.9% uptime SLA guarantee",
      "Dedicated account engineer",
      "Custom security & audit logs",
    ],
    is_popular: false,
    created_at: "",
  },
];

function formatRupiah(amount: number): string {
  if (amount === 0) return "Rp 0";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

async function getLandingData() {
  let isAuthenticated = false;
  let currentPlan: PlanTier | null = null;
  let plans: Plan[] = FALLBACK_PLANS;

  try {
    const supabase = await createClient();

    // Verify the session from its JWT claims and load public pricing concurrently.
    const [{ data: claimsData }, { data: dbPlans }] = await Promise.all([
      supabase.auth.getClaims(),
      supabase
        .from("plans")
        .select("*")
        .order("price_idr", { ascending: true }),
    ]);

    const userId = claimsData?.claims?.sub;
    if (userId) {
      isAuthenticated = true;

      const { data: profile } = await supabase
        .from("profiles")
        .select("plan_tier")
        .eq("id", userId)
        .maybeSingle();

      if (profile?.plan_tier) {
        currentPlan = profile.plan_tier as PlanTier;
      }
    }

    if (dbPlans?.length) {
      plans = dbPlans as Plan[];
    }
  } catch {
    // Use fallback data when Supabase is unavailable.
  }

  return {
    isAuthenticated,
    currentPlan,
    plans,
  };
}

export default async function LandingPage() {
  const { isAuthenticated, currentPlan, plans } = await getLandingData();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Layers className="h-5 w-5" />
            </div>

            <span className="text-lg font-bold tracking-tight">
              saas-starter
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-indigo-600">
              Features
            </a>
            <a href="#architecture" className="transition hover:text-indigo-600">
              Architecture
            </a>
            <a href="#pricing" className="transition hover:text-indigo-600">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  Log in
                </Link>

                <Link
                  href="/login?mode=signup"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="landing-hero relative isolate overflow-hidden border-b border-slate-200 bg-white">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/70 via-white to-white" />

          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700">
                <Sparkles className="h-4 w-4" />
                Next.js 15 · Supabase · Midtrans
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Ship your profitable SaaS in{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  hours, not weeks.
                </span>
              </h1>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                A full-stack SaaS starter built with authentication,
                subscription management, PostgreSQL security, and integrated
                Midtrans payments. Focus on building your product instead of
                rebuilding the same infrastructure.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href={isAuthenticated ? "/dashboard" : "/login?mode=signup"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700"
                >
                  {isAuthenticated ? "Open Dashboard" : "Launch Demo App"}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  Explore Pricing
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Webhook Verification
                </div>

                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-emerald-600" />
                  PostgreSQL RLS
                </div>

                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-emerald-600" />
                  TypeScript
                </div>
              </div>

              <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-white/85 p-3 text-left shadow-xl shadow-indigo-950/5 backdrop-blur sm:grid-cols-3">
                <div className="rounded-xl bg-indigo-50/80 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Authentication</p>
                  <p className="mt-2 text-sm font-bold text-slate-900">Supabase SSR</p>
                  <p className="mt-1 text-xs text-slate-500">Protected user sessions</p>
                </div>
                <div className="rounded-xl bg-emerald-50/80 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Database</p>
                  <p className="mt-2 text-sm font-bold text-slate-900">PostgreSQL + RLS</p>
                  <p className="mt-1 text-xs text-slate-500">Data access policies</p>
                </div>
                <div className="rounded-xl bg-violet-50/80 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">Payments</p>
                  <p className="mt-2 text-sm font-bold text-slate-900">Midtrans Snap</p>
                  <p className="mt-1 text-xs text-slate-500">Verified webhook flow</p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="https://github.com/Bagaas-ind/Saas-starter-midtrans#-checklist-sebelum-produksi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100"
                >
                  Security checklist · Hardening in progress
                  <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="landing-features scroll-mt-20 py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                Core Capabilities
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to build faster
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                Essential SaaS infrastructure connected in one clean
                architecture.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Lock,
                  title: "Authentication",
                  description:
                    "Supabase SSR authentication with protected dashboard routes and session management.",
                  color: "indigo",
                },
                {
                  icon: Database,
                  title: "Database Security",
                  description:
                    "PostgreSQL database with profile provisioning and Row Level Security policies.",
                  color: "emerald",
                },
                {
                  icon: CreditCard,
                  title: "Payment Integration",
                  description:
                    "Midtrans Snap integration supporting QRIS, Virtual Accounts, and e-wallets.",
                  color: "amber",
                },
                {
                  icon: Zap,
                  title: "Runtime Validation",
                  description:
                    "Zod validation for API inputs and environment configuration.",
                  color: "sky",
                },
              ].map((feature) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.title}
                    className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 transition group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-6 text-lg font-bold">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section
          id="architecture"
          className="landing-architecture scroll-mt-20 border-y border-slate-200 bg-white py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                Under the Hood
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                A connected payment architecture
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                A clear transaction lifecycle from checkout initiation to
                subscription fulfillment.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl bg-slate-950 shadow-2xl">
              <div className="flex flex-col gap-3 border-b border-slate-800 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                  Payment & Entitlement Flow
                </span>

                <span className="w-fit rounded-lg bg-slate-800 px-3 py-1.5 font-mono text-xs text-slate-300">
                  POST /api/payment/webhook
                </span>
              </div>

<pre className="overflow-x-auto p-6 font-mono text-xs leading-8 text-slate-300 sm:p-8 sm:text-sm">
{`1. User Checkout
   |
   v
2. API validates session and selected plan
   |
   v
3. Pending transaction is created
   |
   v
4. Midtrans Snap handles payment
   |
   v
5. Webhook verifies payment signature
   |
   v
6. Transaction and subscription fulfillment
   |
   v
7. Dashboard reflects updated entitlement`}
</pre>

              <div className="border-t border-slate-800 px-6 py-4">
                <p className="text-xs leading-6 text-slate-400">
                  Note: Atomic fulfillment and complete concurrent webhook
                  protection remain subject to the project's hardening status.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="landing-pricing scroll-mt-20 py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                Pricing
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Simple and transparent plans
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                Explore the subscription experience and test the integrated
                Midtrans checkout flow.
              </p>
            </div>

            <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
              {plans.map((plan) => {
                const isPopular = plan.is_popular;

                return (
                  <article
                    key={plan.id}
                    className={`landing-price-card relative flex flex-col rounded-3xl bg-white p-8 transition duration-200 ${
                      isPopular
                        ? "border-2 border-indigo-600 shadow-xl shadow-indigo-600/10"
                        : "border border-slate-200 shadow-sm hover:shadow-lg"
                    }`}
                  >
                    {isPopular && (
                      <span className="absolute -top-3.5 right-7 rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white shadow-md">
                        Most Popular
                      </span>
                    )}

                    <div>
                      <h3 className="text-xl font-bold">{plan.name}</h3>

                      <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                        {plan.description}
                      </p>
                    </div>

                    <div className="mt-7">
                      <span className="text-4xl font-extrabold tracking-tight">
                        {formatRupiah(plan.price_idr)}
                      </span>

                      <span className="ml-2 text-sm text-slate-500">
                        / one-time
                      </span>
                    </div>

                    <div className="my-8 h-px bg-slate-100" />

                    <ul className="flex-1 space-y-4">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-slate-600"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-9">
                      <CheckoutButton
                        planId={plan.id}
                        planName={plan.name}
                        priceIdr={plan.price_idr}
                        currentPlan={currentPlan}
                        isAuthenticated={isAuthenticated}
                        variant={isPopular ? "primary" : "outline"}
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-8 text-center text-xs leading-6 text-slate-500">
              Payments are processed through the configured Midtrans
              environment. Available payment methods depend on your account
              configuration.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Layers className="h-4 w-4" />
            </div>

            <span className="font-bold tracking-tight text-slate-900">
              saas-starter
            </span>
          </Link>

          <p className="text-center text-xs text-slate-400">
            © {new Date().getFullYear()} saas-starter. All rights reserved.
          </p>

          <a
            href="https://github.com/Bagaas-ind/Saas-starter-midtrans"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-slate-500 transition hover:text-indigo-600"
          >
            GitHub Repository
          </a>
        </div>
      </footer>
    </div>
  );
}