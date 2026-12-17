import { Suspense } from "react";

type DocsPageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

async function DocsContent({ params }: DocsPageProps) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Documentation</h1>
      <p className="mt-2 font-mono text-sm text-indigo-600">
        {slug.join(" / ")}
      </p>
    </div>
  );
}

export default function DocsPage({ params }: DocsPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-6 py-12 text-sm text-slate-500">
          Loading documentation...
        </div>
      }
    >
      <DocsContent params={params} />
    </Suspense>
  );
}
