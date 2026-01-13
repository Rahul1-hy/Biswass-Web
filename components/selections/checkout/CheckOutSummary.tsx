import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CheckoutSummary() {
  return (
    <Card className="max-w-md mx-auto">
      <CardContent className="space-y-4">
        <h2 className="text-xl font-bold">Order Summary</h2>
        <p>Plan: Pro</p>
        <p>Total: ₹2999</p>

        <Link href="/payment">
          <Button className="w-full bg-blue-700">
            Proceed to Payment
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
