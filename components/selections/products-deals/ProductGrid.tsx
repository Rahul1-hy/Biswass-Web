"use client";

import { ProductCard } from "@/components/selections/products-deals/ProductCard";

interface ProductGridProps {
  products: any[];
  toggleCart: (product: any) => void;
  toggleWishlist: (product: any) => void;
  inCart: (id: number) => boolean;
  inWishlist: (id: number) => boolean;
  updateQuantity: (id: number, qty: number) => void;
  cart: any[];
}

export const ProductGrid = ({
  products,
  toggleCart,
  toggleWishlist,
  inCart,
  inWishlist,
  updateQuantity,
  cart,
}: ProductGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          p={product}
          toggleCart={toggleCart}
          toggleWishlist={toggleWishlist}
          inCart={inCart}
          inWishlist={inWishlist}
          updateQuantity={updateQuantity}
          cart={cart}
        />
      ))}
    </div>
  );
};