import Link from "next/link";

export default function StudentNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
          <svg
            aria-hidden="true"
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16.5h.01" strokeLinecap="round" />
          </svg>
        </div>

        <p className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-rose-500">
          Error 404
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          Student Not Found
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          We couldn&apos;t find a student matching that ID in the university
          directory. Try picking a valid student ID such as{" "}
          <span className="font-mono font-semibold text-slate-700">#101</span>{" "}
          through{" "}
          <span className="font-mono font-semibold text-slate-700">#108</span>.
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard/students"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Back to Students
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
