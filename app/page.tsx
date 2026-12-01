"use client";

import ProductCard from "./component/ProductCard";
import { useProducts } from "./context/ProductContext";

export default function HomePage() {
  const { products } = useProducts();

  return (
    <main style={{ margin: "0 auto", maxWidth: 1100, padding: 24 }}>
      <h1>ShipYard Products</h1>
      <div
        style={{
          display: "grid",
          gap: 20,
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
