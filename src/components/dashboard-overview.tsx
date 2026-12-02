import type { Role } from "@/lib/roles";
import { roleConfig } from "@/config/roles";

const quickStats: Record<Role, { label: string; value: string; note: string }[]> = {
  admin: [
    { label: "Total students", value: "—", note: "School-wide overview" },
    { label: "Teaching staff", value: "—", note: "Across all classes" },
    { label: "Attendance today", value: "—", note: "Daily attendance" },
  ],
  teacher: [
    { label: "My classes", value: "—", note: "Assigned classes" },
    { label: "Students", value: "—", note: "Across your classes" },
    { label: "Attendance", value: "—", note: "Today's register" },
  ],
  student: [
    { label: "My classes", value: "—", note: "Current school term" },
    { label: "Latest grades", value: "—", note: "Recent results" },
    { label: "Attendance", value: "—", note: "This school year" },
  ],
  parent: [
    { label: "My children", value: "—", note: "Linked student profiles" },
    { label: "Latest grades", value: "—", note: "Recent results" },
    { label: "Attendance", value: "—", note: "School year overview" },
  ],
};

export function DashboardOverview({ role }: { role: Role }) {
  const config = roleConfig[role];

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold text-brand">{config.label} dashboard</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{config.welcome}</h1>
        <p className="mt-2 text-slate-500">{config.description}</p>
      </div>

      <section aria-label="Quick overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {quickStats[role].map((stat) => (
          <article key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <p className="mt-3 text-3xl font-bold text-ink">{stat.value}</p>
            <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
          </article>
        ))}
      </section>

      <section className="mt-9">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-ink">Your workspace</h2>
          <p className="mt-1 text-sm text-slate-500">These sections will be connected to school data in a later phase.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {config.navigation.map((item) => (
            <article id={item.label.toLowerCase().replaceAll(" ", "-")} key={item.label} className="scroll-mt-6 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-lg text-brand">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-ink">{item.label}</h3>
                  <p className="mt-0.5 text-xs text-slate-500">Coming in a future phase</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
