"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mail, Loader2, CheckCircle2 } from "lucide-react"

interface SubscribeProps {
  title?: string
  subtitle?: string
  placeholder?: string
  buttonLabel?: string
  successText?: string
}

const Subscribe = ({
  title = "Want to receive updates?",
  subtitle = "Subscribe to our newsletter to get the latest news delivered to your inbox.",
  placeholder = "Enter your email",
  buttonLabel = "Subscribe",
  successText = "Subscribed successfully 🎉",
}: SubscribeProps) => {
  const [email, setEmail] = useState("")
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isValidEmail = emailRegex.test(email)

  async function handleSubscribe() {
    if (!isValidEmail) return

    setLoading(true)
    setMessage(null)

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setMessage(data.message ?? successText)
        setSubscribedEmail(email)
        setEmail("")
      } else {
        setMessage("This email is already subscribed or invalid.")
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-16 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0E38B1]">
          {title}
        </h2>

        <p className="mt-3 text-sm text-gray-600">
          {subtitle}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="relative w-full max-w-xs">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />

            <Input
              type="email"
              placeholder={placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`pl-10 h-11 transition-all focus-visible:ring-[#0E38B1] ${
                email && !isValidEmail ? "border-red-500 focus-visible:ring-red-500" : ""
              }`}
            />
          </div>

          <Button
            onClick={handleSubscribe}
            disabled={loading || !isValidEmail}
            className="h-11 px-8 bg-[#0E38B1] hover:bg-[#0E38B1]/90 font-semibold transition-all disabled:opacity-70"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Subscribing
              </span>
            ) : (
              buttonLabel
            )}
          </Button>
        </div>

        {email && !isValidEmail && (
          <p className="mt-2 text-xs text-red-500">
            Please enter a valid email address.
          </p>
        )}

        {message && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 p-3 rounded-lg bg-green-50 inline-block"
          >
            <div className="flex items-center justify-center gap-2 text-sm text-green-700 font-medium">
              <CheckCircle2 className="h-4 w-4" />
              {message}
            </div>

            {subscribedEmail && (
              <div className="mt-2">
                <Link
                  href="#"
                  className="text-[10px] text-gray-400 uppercase tracking-wider hover:text-red-500 transition-colors underline underline-offset-4"
                >
                  Unsubscribe
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}

export default Subscribe
