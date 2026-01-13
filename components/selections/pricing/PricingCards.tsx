import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const plans = [
  { name: "Basic", price: "₹999", desc: "Starter features" },
  { name: "Pro", price: "₹2999", desc: "Business features" },
  { name: "Enterprise", price: "Custom", desc: "Custom solutions" },
]

export default function PricingCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((plan) => (
        <Card key={plan.name}>
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-3xl font-bold">{plan.price}</p>
            <p className="text-muted-foreground">{plan.desc}</p>
            <Link href="/checkout">
              <Button className="w-full bg-blue-700">
                Buy Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
