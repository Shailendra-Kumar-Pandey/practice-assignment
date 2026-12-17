import { Suspense } from "react";
import { notFound } from "next/navigation";

type StudentPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function StudentPage({
  params,
}: StudentPageProps) {
  return (
    <div>
      <h1>Student Details</h1>
      <Suspense fallback={<p>Loading student details...</p>}>
        <StudentDetails params={params} />
      </Suspense>
    </div>
  );
}

async function StudentDetails({ params }: StudentPageProps) {
  const { id } = await params;

  const studentID = ["101", "102", "103", "104", "105"];

  if(!studentID.includes(id)) {
    notFound();
  }

  return (
    <p>Student ID: {id}</p>
  );
}