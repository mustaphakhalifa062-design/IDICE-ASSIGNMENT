import Link from "next/link";
import type { Role } from "@/lib/roles";
import { roleConfig } from "@/config/roles";

type SidebarProps = { role: Role };

export function Sidebar({ role }: SidebarProps) {
  const config = roleConfig[role];

  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white px-4 py-4 lg:min-h-[calc(100vh-72px)] lg:w-64 lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
      <p className="hidden px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 lg:block">Workspace</p>
      <nav aria-label={`${config.label} navigation`} className="mt-1 flex gap-2 overflow-x-auto lg:mt-4 lg:flex-col lg:gap-1">
        {config.navigation.map((item) => (
          <a key={item.label} href={`#${item.label.toLowerCase().replaceAll(" ", "-")}`} className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-brand">
            <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-md bg-slate-100 text-xs text-slate-600">{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="mt-8 hidden rounded-xl bg-canvas p-4 lg:block">
        <p className="text-sm font-semibold text-ink">Need a hand?</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">Portal sections are placeholders in this first phase.</p>
      </div>
      <Link href="/" className="sr-only">Return to sign in</Link>
    </aside>
  );
}
