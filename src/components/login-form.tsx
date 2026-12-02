"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { roles, type Role } from "@/lib/roles";

const roleNames: Record<Role, string> = {
  admin: "Administrator",
  teacher: "Teacher",
  student: "Student",
  parent: "Parent / Guardian",
};

export function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("admin");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
      setError("Enter an email and password to preview the dashboard.");
      return;
    }

    setError("");
    router.push(`/dashboard/${role}`);
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@school.edu" className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10" />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required placeholder="Enter your password" className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10" />
      </div>
      <div>
        <label htmlFor="role" className="mb-2 block text-sm font-medium text-slate-700">Sign in as</label>
        <select id="role" value={role} onChange={(event) => setRole(event.target.value as Role)} className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10">
          {roles.map((option) => <option key={option} value={option}>{roleNames[option]}</option>)}
        </select>
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button type="submit" className="w-full rounded-lg bg-brand px-4 py-3 font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-brand/20">Continue to dashboard</button>
    </form>
  );
}
