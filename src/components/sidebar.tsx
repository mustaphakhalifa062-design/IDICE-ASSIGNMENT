import Link from "next/link";
import type { Role } from "@/lib/roles";
import { roleConfig } from "@/config/roles";

export function Sidebar({ role }: { role: Role }) {
  const config = roleConfig[role];

  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white px-4 py-4 lg:min-h-[calc(100vh-72px)] lg:w-64 lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
      <nav aria-label={`${config.label} navigation`} className="mt-1 flex gap-2 overflow-x-auto lg:mt-0 lg:flex-col lg:gap-1">
        {config.navigation.map((item) => (
          <a key={item.label} href={`#${item.label.toLowerCase().replaceAll(" ", "-")}`} className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-brand">
            <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-md bg-slate-100 text-xs">{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>
      <Link href="/" className="sr-only">Return to sign in</Link>
    </aside>
  );
}
