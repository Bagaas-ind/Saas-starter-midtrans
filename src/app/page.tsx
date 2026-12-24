import Link from "next/link";
import {
  ArrowRight,
  Check,
  CreditCard,
  Database,
  Layers,
  Receipt,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

import { unstable_cache } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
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

const getCachedLandingPlans = unstable_cache(
  async () => {
    try {
      const supabase = createAdminClient();
      const { data, error } = await supabase
        .from("plans")
        .select("*")
        .order("price_idr", { ascending: true });

      if (!error && data?.length) {
        return data as Plan[];
      }
    } catch {
      // Fall back to the public catalog if the database is unavailable.
    }

    return FALLBACK_PLANS;
  },
  ["landing-plans-v1"],
  { revalidate: 300, tags: ["landing-plans"] }
);

async function getLandingData() {
  let isAuthenticated = false;

  try {
    const supabase = await createClient();
    const { data: claimsData } = await supabase.auth.getClaims();
    isAuthenticated = Boolean(claimsData?.claims?.sub);
  } catch {
    // Keep the public landing page usable when Supabase is unavailable.
  }

  const plans = await getCachedLandingPlans();

  return {
    isAuthenticated,
    currentPlan: null as PlanTier | null,
    plans,
  };
}

export default async function LandingPage() {
  const { isAuthenticated, currentPlan, plans } = await getLandingData();

  return (
    <div className="landing-shell min-h-screen overflow-hidden text-slate-900">
      <header className="landing-nav sticky top-0 z-40">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"><Layers className="h-5 w-5" /></span>
            <span className="text-lg font-extrabold tracking-tight">saas-starter<span className="text-indigo-600">.</span></span>
          </Link>
          <nav className="hidden items-center gap-9 text-sm font-semibold text-slate-500 md:flex">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#architecture" className="hover:text-indigo-600">Architecture</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            {isAuthenticated ? <Link href="/dashboard" className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700">Dashboard <ArrowRight className="ml-1 inline h-4 w-4" /></Link> : <>
              <Link href="/login" className="hidden px-3 py-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 sm:inline-flex">Log in</Link>
              <Link href="/login?mode=signup" className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-indigo-700">Get Started <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
            </>}
          </div>
        </div>
      </header>

      <main>
        <section className="landing-stage relative">
          <div className="landing-orb landing-orb-one" /><div className="landing-orb landing-orb-two" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pb-32 lg:pt-28">
            <div className="relative z-10">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-4 py-2 text-xs font-bold tracking-wide text-indigo-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,.12)]" />
                FULL-STACK SAAS STARTER <span className="text-indigo-300">/</span> NEXT.JS 15
              </div>
              <h1 className="max-w-2xl text-5xl font-black leading-[1.02] tracking-[-.065em] text-slate-950 sm:text-6xl xl:text-[76px]">
                Your SaaS.<br />Ready to <span className="landing-gradient-text">launch.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                Skip the repetitive setup. Start with authentication, secure data, subscription logic, and Midtrans payments already connected.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href={isAuthenticated ? "/dashboard" : "/login?mode=signup"} className="inline-flex items-center justify-center gap-3 rounded-2xl bg-indigo-600 px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-indigo-600/25 transition hover:-translate-y-1 hover:bg-indigo-700">
                  {isAuthenticated ? "Open Dashboard" : "Launch Demo App"} <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#architecture" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:text-indigo-700">
                  Explore the stack <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Webhook verification</span>
                <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-emerald-600" /> PostgreSQL RLS</span>
                <span className="inline-flex items-center gap-2"><Terminal className="h-4 w-4 text-emerald-600" /> TypeScript</span>
              </div>
            </div>

            <div className="landing-preview-wrap relative mx-auto w-full max-w-[590px]">
              <div className="landing-preview relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,.09)]">
                <div className="flex h-12 items-center justify-between border-b border-slate-200 px-4 sm:px-5">
                  <div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white"><Layers className="h-3.5 w-3.5"/></span><span className="text-xs font-bold tracking-tight text-slate-800">saas-starter</span></div>
                  <div className="flex items-center gap-3"><span className="hidden text-[10px] text-slate-500 sm:inline">builder@example.com</span><span className="rounded-md border border-slate-200 px-2 py-1 text-[9px] font-semibold text-slate-600">Sign out</span></div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mb-4"><p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">Account overview</p><h3 className="mt-1 text-base font-bold tracking-tight text-slate-900 sm:text-lg">Welcome back, Builder</h3><p className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">Manage your active subscription plan and billing history.</p></div>
                  <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr]">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                      <div className="flex items-center justify-between gap-1"><p className="text-[8px] font-bold uppercase tracking-wide text-slate-500">Current subscription</p><span className="rounded-full bg-slate-200 px-2 py-0.5 text-[8px] font-bold uppercase text-slate-600">Free</span></div>
                      <p className="mt-3 text-sm font-bold capitalize text-slate-900">Starter Free</p><p className="mt-1 text-[9px] leading-4 text-slate-500">Your current plan. Upgrade anytime for more features.</p>
                      <div className="mt-3 border-t border-slate-200 pt-2 text-[8px] text-slate-400">Account subscription</div>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-3">
                      <p className="text-[9px] font-bold text-slate-700">Pro Builder</p><p className="mt-2 text-base font-bold text-slate-900">Rp 149.000</p><p className="mt-1 text-[9px] text-slate-500">One-time plan purchase</p><div className="mt-3 rounded-md bg-indigo-600 px-2 py-1.5 text-center text-[9px] font-semibold text-white">Choose plan</div>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-3">
                      <p className="text-[9px] font-bold text-slate-700">Scale Team</p><p className="mt-2 text-base font-bold text-slate-900">Rp 499.000</p><p className="mt-1 text-[9px] text-slate-500">One-time plan purchase</p><div className="mt-3 rounded-md border border-slate-200 px-2 py-1.5 text-center text-[9px] font-semibold text-slate-600">Choose plan</div>
                    </div>
                  </div>
                  <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between border-b border-slate-200 px-3 py-3"><div className="flex items-center gap-2"><Receipt className="h-3.5 w-3.5 text-slate-500"/><p className="text-[10px] font-bold text-slate-800">Transaction history</p></div><span className="text-[8px] text-slate-400">0 records</span></div>
                    <div className="flex items-center gap-3 px-3 py-4"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500"><CreditCard className="h-4 w-4"/></span><div><p className="text-[9px] font-semibold text-slate-700">No transactions yet</p><p className="mt-0.5 text-[8px] text-slate-400">Payments made through Midtrans appear here.</p></div></div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-[9px] font-medium tracking-wide text-slate-400">DASHBOARD PREVIEW · REFLECTS IMPLEMENTED ACCOUNT & BILLING UI</p>
            </div>
          </div>
          <div className="border-y border-indigo-100/70 bg-white/75">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 py-5 text-xs font-bold tracking-wide text-slate-400 sm:px-8">
              <span className="text-slate-500">POWERED BY</span><span className="text-slate-700">NEXT.JS 15</span><span>SUPABASE</span><span>POSTGRESQL</span><span>MIDTRANS</span><span>TYPESCRIPT</span>
            </div>
          </div>
        </section>

        <section id="features" className="landing-feature-section scroll-mt-20 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[.22em] text-indigo-600">The foundation</p><h2 className="mt-4 text-4xl font-black tracking-[-.05em] text-slate-950 sm:text-5xl">The boring parts?<br/><span className="text-indigo-600">Already handled.</span></h2></div>
              <p className="max-w-md text-sm leading-7 text-slate-500">A practical foundation for launching a subscription product, with the essential building blocks connected instead of scattered across disconnected examples.</p>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                {icon:Lock,n:"01",title:"Authentication",desc:"Supabase SSR sessions, protected dashboard routes, and reliable sign-in flows.",tag:"SUPABASE AUTH",tone:"violet"},
                {icon:Database,n:"02",title:"Database security",desc:"PostgreSQL profiles, provisioning, and Row Level Security policies.",tag:"POSTGRESQL + RLS",tone:"cyan"},
                {icon:CreditCard,n:"03",title:"Payment integration",desc:"Midtrans Snap checkout with QRIS, Virtual Accounts, and e-wallet options.",tag:"MIDTRANS SNAP",tone:"orange"},
                {icon:Zap,n:"04",title:"Runtime validation",desc:"Zod schemas for API inputs and environment configuration.",tag:"TYPESCRIPT + ZOD",tone:"lime"},
              ].map(({icon:Icon,n,title,desc,tag,tone})=><article key={title} className={`landing-capability capability-${tone} group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:shadow-2xl`}><div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white"><Icon className="h-5 w-5"/></span><span className="font-mono text-xs font-bold text-slate-300">{n}</span></div><h3 className="mt-9 text-xl font-extrabold tracking-tight text-slate-900">{title}</h3><p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-500">{desc}</p><div className="mt-6 inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-[9px] font-black tracking-[.12em] text-slate-500">{tag}</div><div className="capability-glow pointer-events-none absolute -bottom-12 -right-10 h-32 w-32 rounded-full blur-3xl"/></article>)}
            </div>
          </div>
        </section>

        <section id="architecture" className="landing-flow-section scroll-mt-20 overflow-hidden py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center"><p className="text-xs font-black uppercase tracking-[.22em] text-indigo-300">Under the hood</p><h2 className="mt-4 text-4xl font-black tracking-[-.05em] text-white sm:text-5xl">From checkout to access.<br/><span className="text-indigo-300">One connected flow.</span></h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">See how a payment becomes an entitlement inside your application.</p></div>
            <div className="mx-auto mt-14 max-w-5xl rounded-[28px] border border-white/10 bg-white/[.045] p-5 shadow-2xl backdrop-blur sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300"><CreditCard className="h-4 w-4"/></span><div><p className="text-sm font-extrabold text-white">Payment lifecycle</p><p className="text-[10px] text-slate-500">CHECKOUT → WEBHOOK → ENTITLEMENT</p></div></div><code className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-indigo-200">POST /api/payment/webhook</code></div>
              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["01","Checkout","User selects a plan and starts checkout.","USER"],
                  ["02","Create transaction","API validates session and creates a pending transaction.","YOUR API"],
                  ["03","Process payment","Midtrans Snap handles the selected payment method.","MIDTRANS"],
                  ["04","Verify webhook","Signature is checked before transaction processing.","SERVER"],
                  ["05","Fulfill subscription","Transaction and subscription records are updated.","DATABASE"],
                  ["06","Grant access","Dashboard reflects the user's current entitlement.","APP"],
                ].map(([n,title,desc,tag])=><div key={n} className="rounded-2xl border border-white/10 bg-slate-900/80 p-4"><div className="flex items-center justify-between"><span className="font-mono text-xs font-black text-indigo-300">{n}</span><span className="rounded-full bg-white/5 px-2 py-1 text-[8px] font-bold tracking-wider text-slate-500">{tag}</span></div><h3 className="mt-5 text-sm font-extrabold text-white">{title}</h3><p className="mt-2 text-xs leading-6 text-slate-400">{desc}</p></div>)}
              </div>
              <p className="mt-6 border-t border-white/10 pt-5 text-[11px] leading-6 text-slate-500">Hardening note: atomic fulfillment and complete concurrent webhook protection remain in progress. Review the production checklist before deployment.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="landing-pricing-section scroll-mt-20 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="text-center"><p className="text-xs font-black uppercase tracking-[.22em] text-indigo-600">Straightforward pricing</p><h2 className="mt-4 text-4xl font-black tracking-[-.05em] text-slate-950 sm:text-5xl">Pick your starting point.</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-500">Explore the subscription experience and test the integrated Midtrans checkout flow.</p></div>
            <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
              {plans.map((plan) => {const isPopular=plan.is_popular;return <article key={plan.id} className={`landing-plan relative flex flex-col rounded-[28px] p-7 sm:p-8 ${isPopular?"landing-plan-featured":"border border-slate-200 bg-white"}`}>
                {isPopular&&<span className="absolute -top-3 left-8 rounded-full bg-amber-300 px-4 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-950">Most popular</span>}
                <div><p className="text-xs font-black uppercase tracking-[.15em] text-indigo-600">{plan.name}</p><p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">{plan.description}</p></div>
                <div className="mt-7"><span className="text-4xl font-black tracking-[-.05em] text-slate-950">{formatRupiah(plan.price_idr)}</span><span className="ml-2 text-xs font-medium text-slate-400">/ one-time</span></div>
                <div className="my-7 h-px bg-slate-200/80"/>
                <ul className="flex-1 space-y-4">{plan.features.map(feature=><li key={feature} className="flex items-start gap-3 text-sm text-slate-600"><span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${isPopular?"bg-indigo-500/15 text-indigo-600":"bg-emerald-50 text-emerald-600"}`}><Check className="h-3 w-3"/></span>{feature}</li>)}</ul>
                <div className="mt-9"><CheckoutButton planId={plan.id} planName={plan.name} priceIdr={plan.price_idr} currentPlan={currentPlan} isAuthenticated={isAuthenticated} variant={isPopular?"primary":"outline"}/></div>
              </article>})}
            </div>
            <p className="mt-8 text-center text-xs leading-6 text-slate-400">Payments are processed through the configured Midtrans environment. Available payment methods depend on your account configuration.</p>
          </div>
        </section>
        <section className="px-5 pb-20 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-[28px] bg-indigo-600 px-7 py-10 text-center text-white sm:flex-row sm:px-12 sm:text-left"><div><p className="text-xs font-black uppercase tracking-[.2em] text-indigo-200">Start building</p><h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Your next product starts here.</h2></div><Link href={isAuthenticated?"/dashboard":"/login?mode=signup"} className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-indigo-700 shadow-lg transition hover:-translate-y-1">Get started <ArrowRight className="h-4 w-4"/></Link></div></section>
      </main>
      <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-slate-400 sm:flex-row sm:px-8"><Link href="/" className="font-extrabold tracking-tight text-slate-900">saas-starter<span className="text-indigo-600">.</span></Link><p>© {new Date().getFullYear()} saas-starter. All rights reserved.</p><a href="https://github.com/Bagaas-ind/Saas-starter-midtrans" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-indigo-600">GitHub Repository</a></div></footer>
    </div>
  );
}
