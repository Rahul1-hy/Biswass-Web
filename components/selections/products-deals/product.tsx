"use client";

import { ProductCard } from "@/components/selections/products-deals/ProductCard";
import { useShopStore } from "@/store/useShopStore";

export default function ProductsPage() {
  const {
    products,
    cart,
    wishlist,
    toggleCart,
    toggleWishlist,
    updateQuantity,
  } = useShopStore();

  // Helper functions
  const inCart = (id) => cart.some(item => item.id === id);
  const inWishlist = (id) => wishlist.some(item => item.id === id);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Our Products</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
    </div>
  );
}