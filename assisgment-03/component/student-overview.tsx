import type { Student } from "@/lib/students";

export default function StudentOverview({ students }: { students: Student[] }) {
  const activeCount = students.filter((student) => student.status === "Active").length;
  const programsCount = new Set(students.map((student) => student.program)).size;

  return (
    <section className="overview-section" id="overview">
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> ACADEMIC YEAR 2025—26</div>
          <h1>Students</h1>
          <p>Here&apos;s what&apos;s happening across your student community.</p>
        </div>
        <button className="primary-button" type="button">
          <span>＋</span> Add student
        </button>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-topline"><span>Total students</span><span className="stat-icon violet">♧</span></div>
          <div className="stat-value">{students.length}<span className="stat-change">+12%</span></div>
          <div className="stat-footnote">Compared to last semester</div>
          <div className="stat-sparkline violet-spark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="stat-card">
          <div className="stat-topline"><span>Active students</span><span className="stat-icon green">↗</span></div>
          <div className="stat-value">{activeCount}<span className="stat-change">+8%</span></div>
          <div className="stat-footnote">Currently enrolled this term</div>
          <div className="stat-sparkline green-spark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="stat-card">
          <div className="stat-topline"><span>Programs represented</span><span className="stat-icon amber">✳</span></div>
          <div className="stat-value">{programsCount}<span className="stat-unit"> programs</span></div>
          <div className="stat-footnote">Across undergraduate studies</div>
          <div className="program-dots" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="welcome-card">
          <div className="welcome-sun">✳</div>
          <div className="welcome-copy">
            <span>GOOD MORNING, ALEX</span>
            <strong>Make today<br />a great one.</strong>
            <small>Your campus is looking lively.</small>
          </div>
          <div className="welcome-orbit orbit-one" />
          <div className="welcome-orbit orbit-two" />
        </article>
      </div>
    </section>
  );
}
