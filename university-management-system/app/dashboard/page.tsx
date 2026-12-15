import Link from "next/link";

export default function Dashboard() {
  return (
    <>
   <div className="flex min-h-screen flex-col items-center justify-between p-24 bg-amber-200 text-5xl text-black">
    <h1>Welcome to University Dashboard</h1>
    <Link href="/dashboard/students" className="text-blue-500 hover:text-blue-700 text-4xl fixed top-70 font-bold">
      Students
    </Link>
   </div>
    </>
  );
}
