import Link from "next/link";
import TeacherDirectory from "@/component/TeacherDirectory";
import { getTeacherDepartments, TEACHERS } from "@/lib/data";

export default function TeachersPage() {
  const availableCount = TEACHERS.filter((t) => t.status === "Available").length;
  const departmentCount = getTeacherDepartments().length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Teachers
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            University faculty members, office hours, and assigned courses.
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
          <span className="font-semibold text-slate-800">Teachers</span>
        </nav>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Faculty
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {TEACHERS.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Available Now
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">
            {availableCount}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Departments
          </p>
          <p className="mt-2 text-3xl font-bold text-indigo-600">
            {departmentCount}
          </p>
        </div>
      </div>

      <TeacherDirectory />
    </div>
  );
}
