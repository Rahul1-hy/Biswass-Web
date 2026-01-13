"use client";

import { useEffect, useState } from "react";
import { useShopStore } from "@/store/useShopStore";
import {
  ShoppingBag,
  CheckCircle,
  Calendar,
  Package,
  ShieldCheck,
  Home,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import Toast from "@/components/toast/Toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabaseClient";

export default function OrderSummaryPage() {
  const router = useRouter();

  const [toast, setToast] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
    email: "",
  });

  const {
    cart,
    createOrder,
    confirmOrder,
    clearCart,
    coupon,
    discount,
    lastToast,
    clearToast,
    isLoggedIn,
  } = useShopStore();

  /* --------------------------------------------------
     AUTH GUARD (STRICT)
  -------------------------------------------------- */
  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data?.user?.id) {
        router.replace("/login");
        return;
      }

      setUserId(data.user.id);
    };

    loadUser();
  }, [router]);

  /* --------------------------------------------------
     CART GUARD
  -------------------------------------------------- */
  useEffect(() => {
    if (isLoggedIn && cart.length === 0) {
      router.replace("/cart");
    }
  }, [cart, isLoggedIn, router]);

  /* --------------------------------------------------
     TOASTS
  -------------------------------------------------- */
  useEffect(() => {
    if (!lastToast) return;

    if (lastToast === "order_created") {
      setToast("✅ Order created successfully!");
    }
    if (lastToast === "order_confirmed") {
      setToast("✅ Order placed successfully!");
    }

    const t = setTimeout(() => {
      setToast("");
      clearToast();
    }, 3000);

    return () => clearTimeout(t);
  }, [lastToast, clearToast]);

  /* --------------------------------------------------
     TOTALS
  -------------------------------------------------- */
  const subtotal = cart.reduce(
    (sum, item) =>
      sum +
      parseFloat(item.price.replace(/[^0-9.]/g, "")) *
        (item.qty || 1),
    0
  );

  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;
  const tax = Number((total * 0.18).toFixed(2));
  const grandTotal = Number((total + tax).toFixed(2));

  /* --------------------------------------------------
     PLACE ORDER (USER-ID BASED)
  -------------------------------------------------- */
  const handlePlaceOrder = async () => {
  if (!userId) {
    router.push("/login");
    return;
  }

  if (
    !shippingAddress.fullName ||
    !shippingAddress.address ||
    !shippingAddress.phone
  ) {
    setToast("⚠️ Please fill all required shipping details");
    return;
  }

  setIsProcessing(true);

  try {
    
    const orderId = `ORD-${Date.now()}`;

const res = await fetch("/api/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    orderId,              // ✅ REQUIRED BY SCHEMA
    userId,               // ✅ USER BASED
    items: cart.map(i => ({
      ...i,
      price: Number(
        String(i.price).replace(/[^0-9.]/g, "")
      ),
    })),
    shipping: shippingAddress,
    coupon,
    discount,
    subtotal,
    tax,
    total: grandTotal,
  }),
});


    const data = await res.json();

    if (!res.ok) throw new Error("Order failed");

    // ✅ REAL ORDER ID FROM DB
    const realOrderId = data.order._id;

    setToast(`✅ Order placed! Order ID: ${String(realOrderId).slice(-8)}`);

    clearCart();

    router.replace("/cart/order-success");
  } catch (err) {
    console.error(err);
    setToast("❌ Order failed, please try again");
  } finally {
    setIsProcessing(false);
  }
};


  /* --------------------------------------------------
     UI (UNCHANGED)
  -------------------------------------------------- */
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
            <ShoppingBag className="w-8 h-8" />
            Order Summary
          </h1>
          <p className="text-muted-foreground mt-2">
            Review your order and complete checkout
          </p>
        </div>

        <Toast message={toast} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* ORDER ITEMS */}
            <Card>
              <CardHeader className="bg-gray-50">
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Order Items ({cart.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between border-b pb-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                          <ShoppingBag className="w-8 h-8 text-gray-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {item.category}
                          </p>
                          <p className="text-sm">Qty: {item.qty || 1}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{item.price}</p>
                        <p className="text-sm text-muted-foreground">
                          ₹
                          {(
                            parseFloat(item.price.replace(/[^0-9.]/g, "")) *
                            (item.qty || 1)
                          ).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* SHIPPING ADDRESS */}
            <Card>
              <CardHeader className="bg-gray-50 border-b">
                <CardTitle className="flex items-center gap-2">
                  <Home className="w-5 h-5" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label>Full Name *</Label>
                  <Input
                    value={shippingAddress.fullName}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        fullName: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <Label>Phone *</Label>
                  <Input
                    value={shippingAddress.phone}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <Label>Email</Label>
                  <Input
                    value={shippingAddress.email}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        email: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="md:col-span-2">
                  <Label>Address *</Label>
                  <Input
                    value={shippingAddress.address}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        address: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <Label>PIN Code</Label>
                  <Input
                    value={shippingAddress.pincode}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        pincode: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <Label>City</Label>
                  <Input
                    value={shippingAddress.city}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        city: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <Label>State</Label>
                  <Input
                    value={shippingAddress.state}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        state: e.target.value,
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            <Card>
              <CardHeader className="bg-gray-50">
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({discount}%)</span>
                    <span>-₹{discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Tax (GST)</span>
                  <span>₹{tax}</span>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount</span>
                  <span>₹{grandTotal}</span>
                </div>

                {coupon && (
                  <Badge className="bg-green-100 text-green-700">
                    Coupon {coupon} applied
                  </Badge>
                )}

                <div className="pt-4">
                  <Button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="w-full py-6 text-lg"
                  >
                    {isProcessing
                      ? "Processing..."
                      : `Pay ₹${grandTotal}`}
                  </Button>
                </div>

                <div className="text-center text-xs text-muted-foreground pt-2">
                  By placing your order, you agree to our Terms & Privacy Policy
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <ShieldCheck className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Our support team is available 24/7
                </p>
                <Button variant="outline" className="w-full">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
