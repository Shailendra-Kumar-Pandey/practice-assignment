import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>Student Not Found!</h1>

      <p>The requested student does not exist.</p>

      <Link href="/dashboard/students">
        Back to Students
      </Link>
    </div>
  );
}