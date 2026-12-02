import { LoginForm } from "@/components/login-form";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-ink px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-32 -top-28 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 text-xl font-bold">S</span>
          <span className="text-lg font-semibold">School Portal</span>
        </div>
        <div className="relative max-w-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">A better school day starts here</p>
          <h1 className="text-5xl font-bold leading-tight xl:text-6xl">One place for your school community.</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">A simple home for learning, teaching, and keeping families connected.</p>
        </div>
        <p className="relative text-sm text-slate-400">Secondary School Management Portal · Phase 1</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-9 lg:hidden">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand text-xl font-bold text-white">S</div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">School Portal</p>
          </div>
          <p className="text-sm font-semibold text-brand">WELCOME BACK</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">Sign in to your account</h2>
          <p className="mt-2 text-slate-500">Choose your role to preview the matching dashboard.</p>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <LoginForm />
          </div>
          <p className="mt-5 text-center text-xs leading-5 text-slate-500">Phase 1 preview only — no credentials are sent or saved.</p>
        </div>
      </section>
    </main>
  );
}
