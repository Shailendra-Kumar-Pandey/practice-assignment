"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { STUDENTS, type Student } from "@/lib/data";

interface StudentDetailsViewProps {
  student: Student;
}

export default function StudentDetailsView({
  student,
}: StudentDetailsViewProps) {
  // Read student ID from the dynamic route via useParams().
  const params = useParams<{ id: string }>();
  const routeStudentId = params?.id ?? student.id;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              {student.name}
            </h1>
            <span className="rounded-full bg-indigo-50 px-3 py-1 font-mono text-xs font-bold text-indigo-700 ring-1 ring-inset ring-indigo-200">
              ID: #{routeStudentId}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {student.department} &bull; {student.year} &bull; Enrolled{" "}
            {student.enrollmentDate}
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
          <Link href="/dashboard/students" className="hover:text-indigo-600">
            Students
          </Link>
          <span className="text-slate-400">&rsaquo;</span>
          <span className="font-semibold text-slate-800">#{routeStudentId}</span>
        </nav>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Cumulative GPA
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {student.gpa.toFixed(2)}
              </p>
              <p className="mt-1 text-xs font-medium text-emerald-600">
                Out of 4.00 scale
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Attendance Rate
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {student.attendance}%
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-indigo-600"
                  style={{ width: `${student.attendance}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Academic Status
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {student.status}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Advisor: {student.advisor}
              </p>
            </div>
          </div>

          <section className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-800">
              Enrolled Courses ({student.enrolledCourses.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Current semester course registrations for student #{routeStudentId}
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {student.enrolledCourses.map((course, idx) => (
                <div
                  key={course}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {course}
                    </p>
                    <p className="text-xs text-slate-500">
                      CS-{301 + idx} &bull; 3 Credits
                    </p>
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
                    Enrolled
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-800">
              Contact &amp; Profile
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500">Route ID (useParams)</dt>
                <dd className="font-mono font-semibold text-indigo-600">
                  {routeStudentId}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500">Email</dt>
                <dd className="truncate font-medium text-slate-800">
                  {student.email}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500">Phone</dt>
                <dd className="font-medium text-slate-800">{student.phone}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                <dt className="text-slate-500">Advisor</dt>
                <dd className="font-medium text-slate-800">{student.advisor}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Enrolled</dt>
                <dd className="font-medium text-slate-800">
                  {student.enrollmentDate}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800">
              Quick Switch Student
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {STUDENTS.map((item) => (
                <Link
                  key={item.id}
                  href={`/dashboard/students/${item.id}`}
                  className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold transition ${
                    item.id === routeStudentId
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  #{item.id}
                </Link>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4">
              <Link
                href="/dashboard/students"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                &larr; Back to Students Directory
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
