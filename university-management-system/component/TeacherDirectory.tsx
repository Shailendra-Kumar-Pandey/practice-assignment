"use client";

import { useMemo, useState } from "react";
import { getTeacherDepartments, TEACHERS, type Teacher } from "@/lib/data";

function statusClass(status: Teacher["status"]): string {
  switch (status) {
    case "Available":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    case "In Lecture":
      return "bg-indigo-50 text-indigo-700 ring-indigo-200";
    case "On Sabbatical":
      return "bg-amber-50 text-amber-700 ring-amber-200";
  }
}

function initials(name: string): string {
  return name
    .replace(/^(Dr\.|Prof\.)\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export default function TeacherDirectory() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("all");
  const departments = useMemo(() => getTeacherDepartments(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEACHERS.filter((teacher) => {
      const matchesDept =
        department === "all" || teacher.department === department;
      if (!matchesDept) return false;
      if (!q) return true;
      return (
        teacher.name.toLowerCase().includes(q) ||
        teacher.department.toLowerCase().includes(q) ||
        teacher.title.toLowerCase().includes(q) ||
        teacher.courses.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [query, department]);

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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search faculty by name, department, title, or course..."
              aria-label="Search teachers"
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="teacher-dept" className="text-xs font-semibold text-slate-500">
              Department:
            </label>
            <select
              id="teacher-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            >
              <option value="all">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
          <p className="text-base font-semibold text-slate-800">
            No matching faculty members
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try adjusting your search or department filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((teacher) => (
            <article
              key={teacher.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-sm font-bold text-indigo-600">
                      {initials(teacher.name)}
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        {teacher.name}
                      </h2>
                      <p className="text-xs font-medium text-slate-500">
                        {teacher.title}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${statusClass(
                      teacher.status
                    )}`}
                  >
                    {teacher.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-700">Department:</span>{" "}
                    {teacher.department}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">Office:</span>{" "}
                    {teacher.office}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">Experience:</span>{" "}
                    {teacher.experienceYears} years
                  </p>
                  <p className="truncate">
                    <span className="font-semibold text-slate-700">Email:</span>{" "}
                    {teacher.email}
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Assigned Courses
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {teacher.courses.map((course) => (
                    <span
                      key={course}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
