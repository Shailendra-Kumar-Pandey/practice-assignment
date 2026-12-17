import Link from "next/link";
import {
  HOMEWORK_STATUS,
  STUDENTS,
  SURVEY_DATA,
  TEACHERS,
} from "@/lib/data";

function UniversitySurveyChart() {
  const width = 640;
  const height = 240;
  const padLeft = 42;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 36;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const minVal = 5;
  const maxVal = 40;

  const xFor = (index: number) =>
    padLeft + (index / (SURVEY_DATA.length - 1)) * chartW;
  const yFor = (val: number) =>
    padTop + ((maxVal - val) / (maxVal - minVal)) * chartH;

  const highPoints = SURVEY_DATA.map((d, i) => `${xFor(i)},${yFor(d.high)}`).join(" ");
  const lowPoints = SURVEY_DATA.map((d, i) => `${xFor(i)},${yFor(d.low)}`).join(" ");
  const ticks = [5, 10, 15, 20, 25, 30, 35, 40];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-60 w-full min-w-[480px]"
        role="img"
        aria-label="University Survey chart comparing High and Low trends from Jan to Sep"
      >
        {ticks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="3 3"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[11px]"
              >
                {tick}
              </text>
            </g>
          );
        })}

        <polyline
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={lowPoints}
        />

        <polyline
          fill="none"
          stroke="#7c3aed"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={highPoints}
        />

        {SURVEY_DATA.map((d, i) => {
          const x = xFor(i);
          const yHigh = yFor(d.high);
          const yLow = yFor(d.low);

          return (
            <g key={d.month}>
              <rect
                x={x - 11}
                y={yLow - 9}
                width="22"
                height="18"
                rx="4"
                fill="#94a3b8"
              />
              <text
                x={x}
                y={yLow + 3.5}
                textAnchor="middle"
                className="fill-white text-[10px] font-semibold"
              >
                {d.low}
              </text>

              <rect
                x={x - 11}
                y={yHigh - 9}
                width="22"
                height="18"
                rx="4"
                fill="#7c3aed"
              />
              <text
                x={x}
                y={yHigh + 3.5}
                textAnchor="middle"
                className="fill-white text-[10px] font-semibold"
              >
                {d.high}
              </text>

              <text
                x={x}
                y={height - 10}
                textAnchor="middle"
                className="fill-slate-500 text-[11px] font-medium"
              >
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function DashboardPage() {
  const kpiCards = [
    {
      label: "Total Students",
      value: "4,586",
      trend: "+10.32%",
      positive: true,
      subtext: "Since last week",
      iconBg: "bg-orange-50 text-orange-500",
      href: "/dashboard/students",
    },
    {
      label: "New Students",
      value: "323",
      trend: "+21.19%",
      positive: true,
      subtext: "Since last week",
      iconBg: "bg-emerald-50 text-emerald-500",
      href: "/dashboard/students?department=Computer+Science",
    },
    {
      label: "Total Courses",
      value: "103",
      trend: "-10.64%",
      positive: false,
      subtext: "Since last week",
      iconBg: "bg-purple-50 text-purple-600",
      href: "/dashboard/teachers",
    },
    {
      label: "Active Faculty",
      value: `${TEACHERS.length}`,
      trend: "+8.40%",
      positive: true,
      subtext: "Across departments",
      iconBg: "bg-rose-50 text-rose-500",
      href: "/dashboard/teachers",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Dashboard
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            University overview, student enrollment metrics, and academic progress.
          </p>
        </div>

        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 self-start rounded-full bg-slate-200/70 px-4 py-1.5 text-xs font-medium text-slate-600"
        >
          <Link href="/home" className="hover:text-indigo-600">
            Home
          </Link>
          <span className="text-slate-400">&rsaquo;</span>
          <span className="font-semibold text-slate-800">Dashboard</span>
        </nav>
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <div className="grid gap-5 sm:grid-cols-2 xl:col-span-5">
          {kpiCards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-semibold text-slate-700">
                  {card.label}
                </p>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.iconBg}`}
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" />
                  </svg>
                </span>
              </div>

              <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                {card.value}
              </p>

              <p className="mt-3 flex items-center gap-1.5 text-xs">
                <span
                  className={`font-semibold ${
                    card.positive ? "text-emerald-600" : "text-rose-500"
                  }`}
                >
                  {card.trend}
                </span>
                <span className="text-slate-500">{card.subtext}</span>
              </p>
            </Link>
          ))}
        </div>

        <section className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm xl:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-800">
              University Survey
            </h2>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
                High - 2026
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                Low - 2026
              </span>
            </div>
          </div>

          <UniversitySurveyChart />
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-base font-bold text-slate-800">
          Homework Submission Status
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOMEWORK_STATUS.map((item) => (
            <div
              key={item.subject}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {item.subject}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.due}</p>
                </div>
                <span className={`text-sm font-bold ${item.textColor}`}>
                  {item.progress}%
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Recent Student Profiles
            </h2>
            <p className="text-xs text-slate-500">
              Select a student to open their dynamic profile route.
            </p>
          </div>
          <Link
            href="/dashboard/students"
            className="rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-100"
          >
            View All Students &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="pb-3 pr-4">ID</th>
                <th className="pb-3 pr-4">Student</th>
                <th className="pb-3 pr-4">Department</th>
                <th className="pb-3 pr-4">GPA</th>
                <th className="pb-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {STUDENTS.slice(0, 5).map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-indigo-600">
                    #{student.id}
                  </td>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-slate-800">{student.name}</p>
                    <p className="text-xs text-slate-500">{student.email}</p>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{student.department}</td>
                  <td className="py-3 pr-4 font-semibold text-slate-800">
                    {student.gpa.toFixed(2)}
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href={`/dashboard/students/${student.id}`}
                      className="inline-flex items-center rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      Open Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
