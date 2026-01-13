"use client";

import { useEffect, useState } from "react";
import { useShopStore } from "@/store/useShopStore";
import { CheckCircle, ShoppingBag, Home, Package, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";

export default function OrderSuccessPage() {
  const router = useRouter();
  const { currentOrder, orders = [], clearCurrentOrder } = useShopStore();

  const [latestOrder, setLatestOrder] = useState<any>(null);
  const [countdown, setCountdown] = useState(60); // 60 seconds = 1 minute
  const [isRedirecting, setIsRedirecting] = useState(false);

  // ✅ Pick the right order safely
  useEffect(() => {
    if (currentOrder) {
      setLatestOrder(currentOrder);
    } else if (orders.length > 0) {
      setLatestOrder(orders[orders.length - 1]);
    } else {
      setLatestOrder(null);
    }
  }, [currentOrder, orders]);

  // ✅ Countdown timer
  useEffect(() => {
    if (!latestOrder) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [latestOrder]);

  // ✅ Redirect after 1 minute automatically
  useEffect(() => {
    if (!latestOrder) {
      router.replace("#");
      return;
    }

    if (countdown === 0 && !isRedirecting) {
      setIsRedirecting(true);
      const redirectTimer = setTimeout(() => {
        clearCurrentOrder();
        router.push("cart/order-success");
      }, 1000);

      return () => clearTimeout(redirectTimer);
    }
  }, [countdown, latestOrder, router, clearCurrentOrder, isRedirecting]);

  // ✅ Manual redirect handler
  const handleManualRedirect = () => {
    setIsRedirecting(true);
    clearCurrentOrder();
    router.push("/products-deals");
  };

  // ✅ If no order found, show loading
  if (!latestOrder) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  const progressPercentage = ((60 - countdown) / 60) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Card className="border-green-200 shadow-xl">
          <CardContent className="pt-10 pb-8 text-center">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>

            {/* Success Message */}
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              Order Confirmed!
            </h1>
            <p className="text-gray-600 mb-6">
              Thank you for your purchase. Your order has been placed successfully.
            </p>

            {/* Order Details */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">Order ID:</span>
                </div>
                <span className="font-mono text-sm">
                  {latestOrder.id.substring(0, 12)}...
                </span>
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">Total Amount:</span>
                </div>
                <span className="font-bold text-lg">
                  ₹{Number(latestOrder.total || 0).toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-medium">Items:</span>
                <span>{latestOrder.items?.length || 0} items</span>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="mb-6">
              <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Auto-redirecting in:</span>
                <span className="font-bold text-lg text-blue-600">
                  {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
                </span>
              </div>
              
              {/* Progress Bar */}
              <Progress value={progressPercentage} className="h-2" />
              
              <p className="text-xs text-gray-500 mt-2">
                You will be redirected to products page in {countdown} seconds
              </p>
            </div>

            {/* Estimated Delivery */}
            <div className="bg-blue-50 rounded-lg p-4 mb-8">
              <div className="flex items-center justify-center gap-2 text-blue-700">
                <Package className="w-5 h-5" />
                <span className="font-medium">Estimated Delivery:</span>
                <span>3–5 business days</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => router.push(`/orders/${latestOrder.id}`)}
                className="w-full"
              >
                View Order Details
              </Button>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => router.push("/")}
                  className="flex-1"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>

                <Button
                  variant="default"
                  onClick={handleManualRedirect}
                  className="flex-1"
                >
                  Go to Products
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            <p className="text-sm text-gray-500 mt-6">
              A confirmation email has been sent to your registered email address.
              You can track your order from the Orders page.
            </p>
          </CardContent>
        </Card>

        {/* Tips Section */}
        <Card className="mt-6 border-blue-100">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              What's Next?
            </h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5"></div>
                <span>Order confirmation email sent within 15 minutes</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5"></div>
                <span>Track your order status from "My Orders" page</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5"></div>
                <span>Our support team will contact you for delivery updates</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}