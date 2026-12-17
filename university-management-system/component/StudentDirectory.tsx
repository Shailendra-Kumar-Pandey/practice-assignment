"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { getStudentDepartments, STUDENTS, type StudentStatus } from "@/lib/data";

function statusBadgeClass(status: StudentStatus): string {
  switch (status) {
    case "Honors":
      return "bg-indigo-50 text-indigo-700 ring-indigo-200";
    case "Active":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    case "On Leave":
      return "bg-amber-50 text-amber-700 ring-amber-200";
  }
}

export default function StudentDirectory() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get("search") ?? "";
  const departmentFilter = searchParams.get("department") ?? "all";
  const departments = useMemo(() => getStudentDepartments(), []);

  function updateQueryParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clearFilters() {
    router.replace(pathname, { scroll: false });
  }

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDENTS.filter((student) => {
      const matchesDepartment =
        departmentFilter === "all" || student.department === departmentFilter;
      if (!matchesDepartment) return false;
      if (!q) return true;

      return (
        student.id.toLowerCase().includes(q) ||
        student.name.toLowerCase().includes(q) ||
        student.email.toLowerCase().includes(q) ||
        student.department.toLowerCase().includes(q) ||
        student.year.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, departmentFilter]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => updateQueryParam("search", e.target.value)}
              placeholder="Search by student name, ID (e.g. 101), email, or year..."
              aria-label="Search students"
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="dept-filter" className="text-xs font-semibold text-slate-500">
              Department:
            </label>
            <select
              id="dept-filter"
              value={departmentFilter}
              onChange={(e) => updateQueryParam("department", e.target.value)}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            >
              <option value="all">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>

            {(searchQuery || departmentFilter !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="h-11 rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>
            Showing{" "}
            <strong className="font-semibold text-slate-800">
              {filteredStudents.length}
            </strong>{" "}
            of {STUDENTS.length} students
            {searchQuery ? ` matching "${searchQuery}"` : ""}
          </span>

          <span className="font-mono text-[11px] text-slate-400">
            URL query synced via useSearchParams()
          </span>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
          <p className="text-base font-semibold text-slate-800">
            No matching students found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search query or selecting a different department.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Student ID</th>
                  <th className="px-5 py-3.5">Name &amp; Email</th>
                  <th className="px-5 py-3.5">Department</th>
                  <th className="px-5 py-3.5">Year</th>
                  <th className="px-5 py-3.5">GPA</th>
                  <th className="px-5 py-3.5">Attendance</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-4 font-mono text-xs font-bold text-indigo-600">
                      #{student.id}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/dashboard/students/${student.id}`}
                        className="font-semibold text-slate-900 hover:text-indigo-600"
                      >
                        {student.name}
                      </Link>
                      <p className="text-xs text-slate-500">{student.email}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{student.department}</td>
                    <td className="px-5 py-4 text-slate-600">{student.year}</td>
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {student.gpa.toFixed(2)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${student.attendance}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-slate-600">
                          {student.attendance}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusBadgeClass(
                          student.status
                        )}`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/dashboard/students/${student.id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white"
                      >
                        Details
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
