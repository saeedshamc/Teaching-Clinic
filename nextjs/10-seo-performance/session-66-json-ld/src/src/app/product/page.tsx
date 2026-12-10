export default function ProductPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Next.js T-Shirt",
    description: "Official Next.js merchandise",
    image: "https://example.com/shirt.jpg",
    offers: {
      "@type": "Offer",
      price: "29.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <main className="max-w-2xl mx-auto p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-3xl font-bold">Next.js T-Shirt</h1>
      <p className="text-2xl mt-4">$29.99</p>
      <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded">Add to Cart</button>
    </main>
  );
}
