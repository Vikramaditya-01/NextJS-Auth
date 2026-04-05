import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-white px-6 py-12">
      <main className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl backdrop-blur-sm sm:p-12">
        <div className="rounded-2xl bg-slate-900 p-4 shadow-md">
          <Image src="/next.svg" alt="Next.js logo" width={110} height={24} priority />
        </div>

        <div className="space-y-3 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Auth Flow Starter
          </h1>
          <p className="mx-auto max-w-xl text-slate-600">
            Clean and responsive authentication pages built with your existing Tailwind setup.
          </p>
        </div>

        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Link
            href="/login"
            className="rounded-xl bg-slate-900 px-5 py-3 text-center font-medium text-white transition hover:bg-slate-800"
          >
            Open Login
          </Link>
          <Link
            href="/signup"
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-center font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Open Signup
          </Link>
        </div>

        <a
          className="text-sm font-medium text-slate-500 underline underline-offset-4 transition hover:text-slate-700"
          href="https://nextjs.org/docs"
          target="_blank"
          rel="noopener noreferrer"
        >
          Next.js Documentation
        </a>
      </main>
    </div>
  );
}
