import Link from "next/link";

export default function Student() {
  return (
   <div className="flex min-h-screen flex-col items-center justify-between p-24 bg-amber-200 text-5xl text-black">
    <h1>Welcome to Student</h1>
     <Link href="/dashboard/students/:id" className="text-blue-500 hover:text-blue-700 text-4xl fixed top-70 font-bold">
      Students Details
    </Link>
   </div>
  );
}
