"use client";

import { useEffect, useState } from "react";
import { useShopStore } from "@/store/useShopStore";
import { Trash2, Plus, Minus, ShoppingBag, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Toast from "@/components/toast/Toast";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/lib/supabaseClient";

export default function CartPage() {
  const router = useRouter();
  const [toast, setToast] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(true);

  const {
    cart = [],
    toggleCart,
    updateQuantity,
    clearCart,
    isLoggedIn,
    lastToast,
    clearToast,
    discount = 0,
    coupon,
    applyCoupon,
    removeCoupon,
  } = useShopStore();

  /* ----------------------------------------
     AUTH CHECK + LOAD CART FROM DB
  ---------------------------------------- */
  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();
      const userId = data?.user?.id;

      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/cart?userId=${userId}`);
        const items = await res.json();
        useShopStore.setState({ cart: Array.isArray(items) ? items : [] });
      } catch (err) {
        console.error("Cart fetch failed", err);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  /* ----------------------------------------
     SAVE CART TO DB (LOGIN ONLY)
  ---------------------------------------- */
  useEffect(() => {
    const saveCart = async () => {
      const { data } = await supabase.auth.getUser();
      const userId = data?.user?.id;
      if (!userId) return;

      try {
        await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            items: cart,
          }),
        });
      } catch (err) {
        console.error("Cart save failed", err);
      }
    };

    if (isLoggedIn) saveCart();
  }, [cart, isLoggedIn]);

  /* ----------------------------------------
     TOAST HANDLING
  ---------------------------------------- */
  useEffect(() => {
    if (!lastToast) return;

    if (lastToast === "added") setToast("✅ Added to cart");
    if (lastToast === "removed") setToast("🗑️ Removed from cart");
    if (lastToast === "login_required") {
      setToast("⚠️ Please login to use cart");
      setTimeout(() => router.push("/login"), 800);
    }

    const timer = setTimeout(() => {
      setToast("");
      clearToast();
    }, 2000);

    return () => clearTimeout(timer);
  }, [lastToast, clearToast, router]);

  /* ----------------------------------------
     LOGIN REQUIRED SCREEN
  ---------------------------------------- */
  if (!isLoggedIn && !loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 mx-auto text-amber-500 mb-4" />
          <h1 className="text-2xl font-bold mb-2">Login Required</h1>
          <p className="text-gray-600 mb-6">
            Please login to view and manage your cart.
          </p>
          <Button onClick={() => router.push("/login")}>
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  /* ----------------------------------------
     LOADING
  ---------------------------------------- */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-b-2 border-blue-600 rounded-full" />
      </div>
    );
  }

  /* ----------------------------------------
     TOTALS
  ---------------------------------------- */
  const subtotal = cart.reduce(
    (sum, item) =>
      sum +
      parseFloat((item.price || "0").replace(/[^0-9.]/g, "")) *
        (item.qty || 1),
    0
  );

  const discountAmount = (subtotal * discount) / 100;
  const grandTotal = subtotal - discountAmount;

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;
    applyCoupon(couponCode);
    setCouponCode("");
  };

  /* ----------------------------------------
     UI
  ---------------------------------------- */
  return (
    <div className="min-h-screen max-w-5xl mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <ShoppingBag className="w-8 h-8" />
        Your Shopping Cart
      </h1>

      <Toast message={toast} />

      {/* EMPTY CART */}
      {cart.length === 0 ? (
        <div className="text-center py-16 space-y-6 opacity-80">
          <p className="text-lg">Your cart is empty</p>
          <Button asChild size="lg">
            <a href="/products-deals">Browse Products</a>
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* ITEMS */}
          {cart.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex justify-between">
                  <CardTitle>{item.title}</CardTitle>
                  <Button
                    variant="ghost"
                    onClick={() => toggleCart(item)}
                    className="text-red-600"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove
                  </Button>
                </div>
              </CardHeader>

              <CardContent>
                <div className="flex justify-between items-center">
                  <p className="font-semibold">{item.price}</p>

                  <div className="flex items-center gap-3">
                    <Button
                      size="icon"
                      variant="outline"
                      disabled={(item.qty || 1) <= 1}
                      onClick={() =>
                        updateQuantity(item.id, (item.qty || 1) - 1)
                      }
                    >
                      <Minus className="w-3 h-3" />
                    </Button>

                    <span className="font-bold">{item.qty || 1}</span>

                    <Button
                      size="icon"
                      variant="outline"
                      disabled={(item.qty || 1) >= 5}
                      onClick={() =>
                        updateQuantity(item.id, (item.qty || 1) + 1)
                      }
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>

                  <p className="font-bold">
                    ₹
                    {(
                      parseFloat(item.price.replace(/[^0-9.]/g, "")) *
                      (item.qty || 1)
                    ).toFixed(2)}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}

          <Separator />

          {/* COUPON */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-2">
                <Input
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) =>
                    setCouponCode(e.target.value.toUpperCase())
                  }
                />
                <Button onClick={handleApplyCoupon}>Apply</Button>
              </div>

              {coupon && (
                <div className="mt-3 flex justify-between bg-green-50 p-3 rounded">
                  <span>
                    <b>{coupon}</b> ({discount}% OFF)
                  </span>
                  <Button variant="ghost" onClick={removeCoupon}>
                    Remove
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* SUMMARY */}
          <Card>
            <CardContent className="pt-6 space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}

              <Separator />

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>

              <div className="flex gap-3 mt-4">
                <Button variant="outline" onClick={clearCart}>
                  Clear Cart
                </Button>

                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => router.push("/cart/order-summary")}
                >
                  Proceed to Checkout
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
