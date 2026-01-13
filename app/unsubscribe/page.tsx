"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function UnsubscribePage() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState(false)

  async function handleUnsubscribe() {
    if (!email) return

    setLoading(true)
    setMessage(null)
    setError(false)

    try {
      const res = await fetch("/api/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        // ✅ Redirect to home page
        router.push("/")
      } else {
        setError(true)
        setMessage(data.error || "Email not found")
      }
    } catch {
      setError(true)
      setMessage("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center space-y-5">
          <h1 className="text-2xl font-bold">
            Unsubscribe from Newsletter
          </h1>

          <p className="text-sm text-muted-foreground">
            Enter your email address to unsubscribe.
          </p>

          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button
            onClick={handleUnsubscribe}
            disabled={loading}
            className="w-full"
            variant="destructive"
          >
            {loading ? "Processing..." : "Unsubscribe"}
          </Button>

          {message && (
            <p
              className={`text-sm ${
                error ? "text-red-600" : "text-green-600"
              }`}
            >
              {message}
            </p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
