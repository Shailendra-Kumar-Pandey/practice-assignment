import Counter from "@/component/counter";
import DashboardShell from "@/component/dashboard-shell";
import StudentDirectory from "@/component/student-directory";
import StudentOverview from "@/component/student-overview";
import { getStudents } from "@/lib/students";

export default function StudentsPage() {
  const students = getStudents();

  return (
    <DashboardShell counter={<Counter />}>
      <StudentOverview students={students} />
      <StudentDirectory initialStudents={students} />
    </DashboardShell>
  );
}
