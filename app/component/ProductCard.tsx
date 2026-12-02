import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      style={{
        border: "1px solid #ddd",
        borderRadius: 12,
        color: "inherit",
        overflow: "hidden",
        textDecoration: "none",
      }}
    >
      <div
        style={{
          aspectRatio: "4 / 3",
          backgroundColor: product.accent,
          display: "grid",
          placeItems: "center",
        }}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={460}
          height={345}
          unoptimized
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      <div style={{ padding: 16 }}>
        <p style={{ margin: "0 0 4px", opacity: 0.7 }}>
          {product.category}
        </p>

        <h2 style={{ margin: "0 0 8px" }}>{product.name}</h2>

        <p style={{ margin: "0 0 12px" }}>{product.tagline}</p>

        <strong>₹{product.price}</strong>
      </div>
    </Link>
  );
}