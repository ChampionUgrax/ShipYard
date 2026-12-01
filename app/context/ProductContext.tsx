 "use client";

import { createContext, useContext, type PropsWithChildren } from "react";
import { getProduct, products, type Product } from "../data/product";

interface ProductContextValue {
  products: Product[];
  getProductById: (id: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextValue | null>(null);

export function ProductProvider({ children }: PropsWithChildren) {
  return (
    <ProductContext.Provider
      value={{ products, getProductById: getProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error("useProducts must be used inside ProductProvider");
  }

  return context;
}
