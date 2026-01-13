"use client";

import { useEffect, useState } from "react";
import { useShopStore } from "@/store/useShopStore";
import { HeartOff, ShoppingCart, LogIn } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";

export default function FavPage() {
  const { wishlist, toggleWishlist, toggleCart, cart } = useShopStore();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  /* ---------- AUTH CHECK (same as Header) ---------- */
  useEffect(() => {
    const loadSession = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
    };

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Wishlist</h1>

      {/* EMPTY STATE */}
      {wishlist.length === 0 ? (
        <div className="text-center py-16 space-y-4 opacity-80">
          <p>Your wishlist is empty.</p>

          {!isLoggedIn ? (
            <Link href="/login">
              <Button>
                <LogIn className="w-4 h-4 mr-2" />
                Login to add items
              </Button>
            </Link>
          ) : (
            <Link href="/products-deals">
              <Button>Browse Products</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {wishlist.map((item) => (
            <Card key={item.id} className="rounded-2xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{item.title}</CardTitle>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      const exists = cart.some(
                        (p) => p.id === item.id
                      );

                      if (exists) {
                        toast.error("Item already in cart");
                        return;
                      }

                      toggleCart(item);
                      toast.success("Added to cart");
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add to Cart
                  </Button>

                  <Button
                    variant="destructive"
                    onClick={() => {
                      toggleWishlist(item);
                      toast.success("Removed from wishlist");
                    }}
                  >
                    <HeartOff className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="flex items-center justify-between text-sm">
                <p className="font-medium">{item.price}</p>
                <p className="text-gray-500">{item.category}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
