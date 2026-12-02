import type { Role } from "@/lib/roles";
import { roleConfig } from "@/config/roles";

export function DashboardOverview({ role }: { role: Role }) {
  const config = roleConfig[role];

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
      <p className="text-sm font-semibold text-brand">{config.label} dashboard</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{config.welcome}</h1>
      <p className="mt-2 text-slate-500">{config.description}</p>

      <section aria-label="Quick overview" className="mt-8 grid gap-4 sm:grid-cols-3">
        {["Overview", "Summary", "Activity"].map((label) => (
          <article key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-bold text-ink">—</p>
            <p className="mt-2 text-xs text-slate-400">Placeholder for live data</p>
          </article>
        ))}
      </section>

      <section className="mt-9">
        <h2 class="text-lg font-bold text-ink">Your workspace</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {config.navigation.map((item) => (
            <article id={item.label.toLowerCase().replaceAll(" ", "-")} key={item.label} className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-semibold text-ink">{item.label}</h3>
              <p className="mt-1 text-xs text-slate-500">Coming in a future phase</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
