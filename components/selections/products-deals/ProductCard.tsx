"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tag, Star, ShoppingCart, Heart, Plus, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export const ProductCard = ({
  p,
  toggleCart,
  toggleWishlist,
  inCart,
  inWishlist,
  updateQuantity,
  cart,
}) => {
  const router = useRouter();

  // 🔐 USER STATE
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user ?? null);
    });
  }, []);

  const cartItem = cart?.find((item) => item.id === p.id);
  const currentQuantity = cartItem?.qty || 0;

  const isInCart = inCart(p.id);
  const isInWishlist = inWishlist(p.id);

  const isOutOfStock = p?.stock === "Out of Stock";

  // 🛑 Auto remove if stock becomes 0
  useEffect(() => {
    if (isOutOfStock && isInCart) {
      toggleCart?.(p);
    }
  }, [isOutOfStock, isInCart]);

  // 🚫 prevent add if OOS
  const safeToggleCart = () => {
    if (isOutOfStock) return;
    toggleCart?.(p);
  };

  // 🔐 LOGIN REQUIRED — ADD TO CART
  const handleAddToCart = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    safeToggleCart();
  };

  // 🔐 LOGIN REQUIRED — WISHLIST
  const handleWishlist = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    toggleWishlist?.(p);
  };

  return (
    <motion.div whileHover={{ y: -8, scale: 1.02 }}>
      <Card className="rounded-2xl overflow-hidden shadow-lg relative">

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 z-20 flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              OUT OF STOCK
            </span>
          </div>
        )}

        {/* image */}
        {p.image && (
          <img src={p.image} className="w-full h-48 object-cover" />
        )}

        <CardHeader>
          <CardTitle>{p.title}</CardTitle>
          <span className="text-xs">Category: {p.category}</span>
        </CardHeader>

        <CardContent className="space-y-4">

          {/* price / rating */}
          <div className="flex justify-between">
            <span className="text-2xl font-bold">{p.price}</span>
            <span className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4" /> {p.rating}
            </span>
          </div>

          <div className="grid gap-3">

            {/* OUT OF STOCK */}
            {isOutOfStock ? (
              <Button disabled>Out of Stock</Button>
            ) : isInCart ? (
              <>
                {/* quantity controls */}
                <div className="flex justify-between bg-primary/10 p-2 rounded-xl">

                  <div className="flex gap-2">

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newQty = currentQuantity - 1;

                        if (newQty <= 0) {
                          toggleCart?.(p);
                        } else {
                          updateQuantity?.(p.id, newQty);
                        }
                      }}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>

                    <span className="font-bold w-8 text-center">
                      {currentQuantity}
                    </span>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        updateQuantity?.(p.id, currentQuantity + 1)
                      }
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>

                  <Button onClick={() => router.push("/cart")}>
                    Go to Cart
                  </Button>
                </div>
              </>
            ) : (
              <Button onClick={handleAddToCart}>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            )}

            {/* ❤️ WISHLIST */}
            <Button
              variant={isInWishlist ? "default" : "outline"}
              onClick={handleWishlist}
            >
              <Heart className="w-4 h-4 mr-2" />
              {isInWishlist ? "In Wishlist" : "Add to Wishlist"}
            </Button>
          </div>

        </CardContent>
      </Card>
    </motion.div>
  );
};
