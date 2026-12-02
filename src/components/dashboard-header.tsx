import Link from "next/link";
import type { Role } from "@/lib/roles";
import { roleConfig } from "@/config/roles";

export function DashboardHeader({ role }: { role: Role }) {
  const config = roleConfig[role];

  return (
    <header className="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
      <Link href="/" className="flex items-center gap-3" aria-label="School Portal home">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand font-bold text-white">S</span>
        <span className="text-sm font-bold text-ink sm:text-base">School Portal</span>
      </Link>
      <div className="flex items-center gap-3 sm:gap-5">
        <span className="hidden rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-brand sm:inline-flex">{config.label}</span>
        <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-brand">{config.label.charAt(0)}</span>
        <Link href="/" className="text-sm font-medium text-slate-500 hover:text-ink">Sign out</Link>
      </div>
    </header>
  );
}
