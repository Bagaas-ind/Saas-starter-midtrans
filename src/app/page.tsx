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

            <div className="landing-preview-wrap relative mx-auto w-full max-w-[620px]">
              <div className="landing-preview-glow" />
              <div className="landing-preview relative rounded-[28px] border border-white/80 bg-white p-3 shadow-[0_35px_100px_rgba(54,47,130,.18)] sm:p-4">
                <div className="flex items-center justify-between border-b border-slate-100 px-3 pb-4 pt-2">
                  <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[10px] font-semibold text-slate-500">app.saas-starter.dev</span>
                  <span className="h-2 w-8 rounded-full bg-slate-100" />
                </div>
                <div className="grid grid-cols-[138px_1fr] gap-3 pt-3 sm:grid-cols-[158px_1fr] sm:gap-4">
                  <aside className="rounded-2xl bg-slate-950 p-3 text-white sm:p-4">
                    <div className="mb-7 flex items-center gap-2 text-xs font-extrabold"><span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-500"><Layers className="h-3.5 w-3.5" /></span> workspace</div>
                    {["Overview","Projects","Customers","Billing","Settings"].map((item,i)=><div key={item} className={`mb-2 flex items-center gap-2 rounded-lg px-2 py-2 text-[10px] font-semibold ${i===0?"bg-indigo-500 text-white":"text-slate-400"}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{item}</div>)}
                    <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-3"><p className="text-[9px] text-slate-400">CURRENT PLAN</p><p className="mt-1 text-xs font-bold">Pro Builder</p><div className="mt-2 h-1 rounded-full bg-white/10"><div className="h-1 w-3/4 rounded-full bg-indigo-400" /></div></div>
                  </aside>
                  <div className="min-w-0 p-1 sm:p-2">
                    <div className="flex items-center justify-between"><div><p className="text-[10px] font-medium text-slate-400">MONDAY, OVERVIEW</p><h3 className="mt-1 text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">Good morning 👋</h3></div><div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500" /></div>
                    <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-3"><p className="text-[9px] font-semibold text-slate-400">TOTAL REVENUE</p><p className="mt-1 text-base font-black text-slate-900 sm:text-xl">Rp 8.4M</p><p className="mt-1 text-[9px] font-bold text-emerald-600">↗ 12.8% this month</p></div>
                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-3"><p className="text-[9px] font-semibold text-slate-400">ACTIVE USERS</p><p className="mt-1 text-base font-black text-slate-900 sm:text-xl">1,284</p><p className="mt-1 text-[9px] font-bold text-emerald-600">↗ 8.2% this month</p></div>
                    </div>
                    <div className="mt-3 rounded-xl border border-slate-100 p-3 sm:p-4"><div className="flex items-center justify-between"><p className="text-[10px] font-bold text-slate-700">Revenue overview</p><span className="text-[9px] text-slate-400">Last 7 days</span></div><div className="mt-4 flex h-24 items-end gap-2 sm:h-28">{[35,52,42,70,55,83,64,96,72,88,67,100].map((h,i)=><div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-600 to-violet-400" style={{height:`${h}%`,opacity:.55+i*.035}} />)}</div><div className="mt-2 flex justify-between text-[8px] text-slate-400"><span>MON</span><span>WED</span><span>FRI</span><span>SUN</span></div></div>
                    <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-3"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700"><Check className="h-4 w-4" /></span><div><p className="text-[9px] font-bold text-emerald-900">Payment received</p><p className="text-[8px] text-emerald-700">Midtrans · QRIS</p></div></div><span className="text-[10px] font-extrabold text-emerald-800">+ Rp149K</span></div>
                  </div>
                </div>
              </div>
              <div className="landing-float-card absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:flex"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700"><ShieldCheck className="h-5 w-5" /></span><div><p className="text-xs font-extrabold text-slate-900">Secure by design</p><p className="mt-0.5 text-[10px] text-slate-500">RLS · SSR · Verified webhook</p></div></div>
              <div className="landing-float-tag absolute -right-3 top-10 hidden rounded-xl bg-slate-950 px-4 py-3 text-xs font-bold text-white shadow-xl sm:block">Built for builders <Sparkles className="ml-1 inline h-3.5 w-3.5 text-amber-300" /></div>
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
