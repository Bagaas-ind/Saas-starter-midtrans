export default function DashboardLoading() {
  return (
    <main className="min-h-screen bg-slate-50" aria-label="Loading dashboard">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="h-9 w-36 animate-pulse rounded-lg bg-slate-100" />
          <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-100" />
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-8 w-64 max-w-full animate-pulse rounded-lg bg-slate-200" />
        <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-slate-100" />
        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="h-4 w-32 animate-pulse rounded bg-slate-100" />
              <div className="mt-5 h-8 w-40 animate-pulse rounded bg-slate-200" />
              <div className="mt-3 h-4 w-full animate-pulse rounded bg-slate-100" />
              <div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-slate-100" />
              <div className="mt-8 h-10 w-full animate-pulse rounded-xl bg-slate-100" />
            </div>
          ))}
        </section>
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="h-5 w-48 animate-pulse rounded bg-slate-200" />
          <div className="mt-6 space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-12 animate-pulse rounded-lg bg-slate-50" />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
