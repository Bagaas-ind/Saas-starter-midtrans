import Link from "next/link";
import { unstable_cache } from "next/cache";
import { ArrowRight, Check, CreditCard, Database, Layers, Lock, ShieldCheck, Zap } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/admin";
import { CheckoutButton } from "@/components/CheckoutButton";
import type { Plan, PlanTier } from "@/types/database";

const FALLBACK_PLANS: Plan[] = [
  { id: "free", name: "Starter Free", description: "For solo builders validating an idea.", price_idr: 0, features: ["Up to 3 active projects", "Community support", "Basic analytics dashboard", "Standard API rate limits"], is_popular: false, created_at: "" },
  { id: "pro", name: "Pro Builder", description: "For products ready to grow and monetize.", price_idr: 149000, features: ["Unlimited active projects", "Priority email support", "Advanced usage analytics", "Custom webhook integrations", "Higher API rate limits"], is_popular: true, created_at: "" },
  { id: "enterprise", name: "Scale Team", description: "For teams that need more control.", price_idr: 499000, features: ["Everything in Pro Builder", "Team member access", "Advanced security controls", "Audit log support", "Priority assistance"], is_popular: false, created_at: "" },
];

const getPlans = unstable_cache(async () => {
  try {
    const { data, error } = await createAdminClient().from("plans").select("*").order("price_idr");
    if (!error && data?.length) return data as Plan[];
  } catch {
    // The public page remains available when the catalog service is unavailable.
  }
  return FALLBACK_PLANS;
}, ["landing-plans-v2"], { revalidate: 300, tags: ["landing-plans"] });

function money(value: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

const features = [
  { icon: Lock, title: "Authentication", text: "Supabase SSR sessions and protected application routes." },
  { icon: Database, title: "Secure data", text: "PostgreSQL with Row Level Security and user-scoped records." },
  { icon: CreditCard, title: "Payments", text: "Midtrans Snap checkout and server-side payment notifications." },
  { icon: Zap, title: "Type-safe APIs", text: "TypeScript and Zod validation for predictable request handling." },
];

export default async function LandingPage() {
  const plans = await getPlans();
  return (
    <div className="landing-shell min-h-screen">
      <header className="landing-nav z-40">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white"><Layers className="h-5 w-5" /></span>
            saas-starter<span className="-ml-2 text-indigo-600">.</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#workflow" className="hover:text-indigo-600">Workflow</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 sm:inline-flex">Sign in</Link>
            <Link href="/login?mode=signup" className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">Get started <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </header>

      <main>
        <section className="landing-stage">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> OPEN-SOURCE SAAS FOUNDATION
              </div>
              <h1 className="mt-7 max-w-2xl text-5xl font-bold leading-[1.06] tracking-[-.055em] text-slate-950 sm:text-6xl">Build your SaaS on a <span className="landing-gradient-text">solid foundation.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">Start with authentication, secure data, subscriptions, and Indonesian payment integration already connected. Spend less time wiring infrastructure and more time building your product.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/login?mode=signup" className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-indigo-700">Start building <ArrowRight className="h-4 w-4" /></Link>
                <a href="#features" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:border-slate-300">Explore features</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Webhook verification</span>
                <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-emerald-600" /> Database RLS</span>
                <span className="inline-flex items-center gap-2"><Layers className="h-4 w-4 text-emerald-600" /> Next.js App Router</span>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-indigo-600">Included foundation</p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">The essential pieces, connected.</h2>
              <div className="mt-7 space-y-5">
                {[
                  ["01", "User authentication", "Sign up, sign in, and protected routes."],
                  ["02", "Subscription lifecycle", "Plans, entitlements, and billing history."],
                  ["03", "Payment processing", "Midtrans Snap with verified server callbacks."],
                  ["04", "Data access controls", "PostgreSQL policies and server-side validation."],
                ].map(([n, title, text]) => <div key={n} className="flex gap-4 border-b border-slate-100 pb-5 last:border-0 last:pb-0"><span className="pt-0.5 font-mono text-xs font-bold text-indigo-600">{n}</span><div><h3 className="text-sm font-semibold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{text}</p></div></div>)}
              </div>
              <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-100 pt-5">{["Next.js 15", "Supabase", "PostgreSQL", "Midtrans", "TypeScript"].map(x => <span key={x} className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">{x}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="features" className="landing-feature-section scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-indigo-600">Core capabilities</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">A practical stack, not another demo.</h2><p className="mt-4 text-sm leading-7 text-slate-500">A clear starting point for the infrastructure most subscription products need.</p></div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ icon: Icon, title, text }) => <article key={title} className="landing-capability rounded-2xl border border-slate-200 bg-white p-6"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon className="h-5 w-5" /></span><h3 className="mt-5 text-base font-semibold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></article>)}
            </div>
          </div>
        </section>

        <section id="workflow" className="landing-flow-section scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-indigo-300">Payment workflow</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">From checkout to access.</h2><p className="mt-4 text-sm leading-7 text-slate-300">Payment status is confirmed on the server before subscription access is updated.</p></div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Choose a plan", "The customer selects a subscription."],
                ["02", "Create checkout", "The server validates the user and amount."],
                ["03", "Pay with Midtrans", "Snap handles the selected payment method."],
                ["04", "Verify and fulfill", "A verified notification updates access."],
              ].map(([n, title, text]) => <div key={n} className="rounded-xl border border-white/10 bg-white/[.04] p-5"><span className="font-mono text-xs font-bold text-indigo-300">{n}</span><h3 className="mt-4 text-sm font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{text}</p></div>)}
            </div>
          </div>
        </section>

        <section id="pricing" className="landing-pricing-section scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-xl text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-indigo-600">Plans</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Choose how you build.</h2><p className="mt-4 text-sm leading-7 text-slate-500">Start free, then upgrade when your product needs more.</p></div>
            <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
              {plans.map(plan => <article key={plan.id} className={`landing-plan relative flex flex-col rounded-2xl border p-6 sm:p-7 ${plan.is_popular ? "landing-plan-featured" : "border-slate-200 bg-white"}`}>
                {plan.is_popular && <span className="mb-4 inline-flex w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">Most popular</span>}
                <h3 className="text-base font-bold text-slate-900">{plan.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{plan.description}</p>
                <p className="mt-6 text-3xl font-bold tracking-tight text-slate-950">{money(plan.price_idr)}<span className="ml-1 text-xs font-medium text-slate-500">/ plan</span></p>
                <div className="my-6 h-px bg-slate-200" />
                <ul className="flex-1 space-y-3">{plan.features.map(item => <li key={item} className="flex gap-2.5 text-sm text-slate-600"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{item}</li>)}</ul>
                <div className="mt-8"><CheckoutButton planId={plan.id as PlanTier} planName={plan.name} priceIdr={plan.price_idr} currentPlan={null} isAuthenticated={false} variant={plan.is_popular ? "primary" : "outline"} /></div>
              </article>)}
            </div>
            <p className="mt-6 text-center text-xs text-slate-500">Payments are processed securely by Midtrans. Subscription access is updated after server-side confirmation.</p>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8"><p>© {new Date().getFullYear()} saas-starter. Open-source SaaS foundation.</p><Link href="/login" className="font-semibold text-slate-600 hover:text-indigo-600">Sign in to your account</Link></div>
      </footer>
    </div>
  );
}
