import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProduct, products } from "../../data/product";

// Generate routes for all available products.
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: 24 }}>
      <Link href="/">Back to products</Link>

      <Suspense fallback={<p>Loading product...</p>}>
        <ProductDetails params={params} />
      </Suspense>
    </main>
  );
}

async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <article style={{ marginTop: 24 }}>
      <div
        style={{
          height: 160,
          backgroundColor: product.accent,
          display: "grid",
          placeItems: "center",
          fontSize: 64,
        }}
      >
        {product.emoji}
      </div>

      <p>{product.category}</p>
      <h1>{product.name}</h1>
      <p>{product.tagline}</p>
      <p>{product.description}</p>
      <p style={{ fontWeight: "bold", fontSize: 18 }}>
        ₹{product.price}
      </p>

      <h2>Specs</h2>
      <ul>
        {product.specs.map((spec) => (
          <li key={spec}>{spec}</li>
        ))}
      </ul>
    </article>
  );
}