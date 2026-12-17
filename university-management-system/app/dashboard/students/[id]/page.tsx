import { Suspense } from "react";
import { notFound } from "next/navigation";
import StudentDetailsView from "@/component/StudentDetailsView";
import { getStudentById } from "@/lib/data";

type StudentPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function StudentDetailsLoader({ params }: StudentPageProps) {
  const { id } = await params;
  const student = getStudentById(id);

  if (!student) {
    notFound();
  }

  return <StudentDetailsView student={student} />;
}

export default function StudentDetailsPage({ params }: StudentPageProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="h-12 w-64 animate-pulse rounded-xl bg-slate-200/80" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="h-64 animate-pulse rounded-2xl bg-white shadow-sm lg:col-span-2" />
            <div className="h-64 animate-pulse rounded-2xl bg-white shadow-sm" />
          </div>
        </div>
      }
    >
      <StudentDetailsLoader params={params} />
    </Suspense>
  );
}
