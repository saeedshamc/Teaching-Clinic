export default function ArticlePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Getting Started with Next.js",
    description: "A guide to Next.js",
    author: { "@type": "Person", name: "Jane Doe" },
    datePublished: "2024-01-15",
    dateModified: "2024-01-20",
    image: "https://example.com/og.jpg",
  };

  return (
    <article className="max-w-2xl mx-auto p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-3xl font-bold mb-4">Getting Started with Next.js</h1>
      <p className="text-gray-600">Learn how to build modern web apps with Next.js App Router.</p>
    </article>
  );
}
