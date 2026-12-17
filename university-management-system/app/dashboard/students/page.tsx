import Link from "next/link";
import { Suspense } from "react";
import StudentDirectory from "@/component/StudentDirectory";

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Students
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Browse enrolled university students, search with URL query parameters, and inspect individual profiles.
          </p>
        </div>

        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 self-start rounded-full bg-slate-200/70 px-4 py-1.5 text-xs font-medium text-slate-600"
        >
          <Link href="/dashboard" className="hover:text-indigo-600">
            Dashboard
          </Link>
          <span className="text-slate-400">&rsaquo;</span>
          <span className="font-semibold text-slate-800">Students</span>
        </nav>
      </div>

      <Suspense
        fallback={
          <div className="space-y-4">
            <div className="h-24 animate-pulse rounded-2xl bg-white shadow-sm" />
            <div className="h-80 animate-pulse rounded-2xl bg-white shadow-sm" />
          </div>
        }
      >
        <StudentDirectory />
      </Suspense>
    </div>
  );
}
