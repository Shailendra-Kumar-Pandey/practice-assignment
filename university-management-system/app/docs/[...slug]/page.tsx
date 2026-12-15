type DocsPageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function DocsPage({
  params,
}: DocsPageProps) {
  const { slug } = await params;

  return (
    <div>
      <h1>Documentation</h1>

      <p>{slug.join(" / ")}</p>
    </div>
  );
}