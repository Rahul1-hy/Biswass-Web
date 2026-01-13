"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Package,
  Truck,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

export default function OrderHistoryPage() {
  const router = useRouter();

  const [userId, setUserId] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* -----------------------------
     LOAD AUTH USER (FIXED)
  ----------------------------- */
  useEffect(() => {
    const loadAuth = async () => {
      const { data } = await supabase.auth.getSession();
      setUserId(data.session?.user.id || null);
      setAuthChecked(true);
    };

    loadAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserId(session?.user.id || null);
      setAuthChecked(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  /* -----------------------------
     LOAD USER ORDERS (FIXED)
  ----------------------------- */
  useEffect(() => {
    if (!authChecked) return;

    if (!userId) {
      setLoading(false);
      return;
    }

    const loadOrders = async () => {
      try {
        const res = await fetch("/api/orders/my", {
          headers: {
            "x-user-id": userId,
          },
        });

        if (!res.ok) throw new Error("Failed to fetch orders");

        const data = await res.json();
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [userId, authChecked]);

  /* -----------------------------
     LOADING (AUTH + DATA)
  ----------------------------- */
  if (!authChecked || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-b-2 border-blue-600 rounded-full mx-auto mb-4" />
          <p>Loading your orders…</p>
        </div>
      </div>
    );
  }

  /* -----------------------------
     NOT LOGGED IN
  ----------------------------- */
  if (!userId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 mx-auto text-amber-500 mb-4" />
          <h1 className="text-2xl font-bold mb-2">Login Required</h1>
          <p className="text-gray-600 mb-6">
            Please login to see your order history.
          </p>
          <Button onClick={() => router.push("/login")}>
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  /* -----------------------------
     ERROR
  ----------------------------- */
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
          <h1 className="text-xl font-bold">{error}</h1>
          <Button className="mt-4" onClick={() => location.reload()}>
            Reload
          </Button>
        </div>
      </div>
    );
  }

  /* -----------------------------
     MAIN UI (UNCHANGED)
  ----------------------------- */
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={() => router.back()} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Package className="w-8 h-8" />
            Order History
          </h1>

          <p className="text-gray-600">
            View your previous orders and track status
          </p>
        </div>

        {/* NO ORDERS */}
        {orders.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-xl font-semibold">No Orders Found</h2>
              <p className="text-gray-600 mb-6">
                Looks like you haven’t placed any orders yet.
              </p>
              <Button asChild>
                <Link href="/">Start Shopping</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order._id}>
                <CardHeader className="bg-gray-50 border-b">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Order #{order._id.slice(0, 8)}
                    </CardTitle>

                    <Badge>{order.status || "pending"}</Badge>
                  </div>
                </CardHeader>

                <CardContent className="pt-6">
                  {order.items.map((item: any) => (
                    <div
                      key={item.id}
                      className="flex justify-between py-2 border-b last:border-0"
                    >
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-gray-500">
                          Qty: {item.qty}
                        </p>
                      </div>

                      <p>₹{item.price * item.qty}</p>
                    </div>
                  ))}

                  <Separator className="my-4" />

                  <div className="flex justify-between font-bold">
                    <span>Total Paid</span>
                    <span>₹{order.total}</span>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <Button size="sm" variant="outline">
                      <Truck className="w-4 h-4 mr-2" />
                      Track Order
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        router.push(`/orders/${order._id}`)
                      }
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
