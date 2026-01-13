"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mail, Loader2, CheckCircle2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"


const Subscribe = () => {
  const [email, setEmail] = useState("")
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  // 🔹 Email Validation Logic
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
        setMessage(data.message ?? "Subscribed successfully 🎉")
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
          Want to receive updates?
        </h2>

        <p className="mt-3 text-sm text-gray-600">
          Subscribe to our newsletter to get the latest news delivered to your inbox.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="relative w-full max-w-xs">
            {/* 🔹 EMAIL ICON */}
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            
            <Input
              type="email"
              placeholder="Enter your email"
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
              "Subscribe"
            )}
          </Button>
        </div>

        {/* 🔹 VALIDATION ERROR MSG */}
        {email && !isValidEmail && (
          <p className="mt-2 text-xs text-red-500">Please enter a valid email address.</p>
        )}

        {/* 🔹 SUCCESS MESSAGE */}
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
    <Dialog>
      <DialogTrigger asChild>
        <button
          className="text-[10px] text-gray-400 uppercase tracking-wider hover:text-red-500 transition-colors underline underline-offset-4"
        >
          Unsubscribe
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Unsubscribe Request</DialogTitle>
          <DialogDescription>
            You can request to remove your email from our mailing list.
          </DialogDescription>
        </DialogHeader>

        <div className="text-sm space-y-3">
          <p>
            To unsubscribe, please contact our support team at:
          </p>

          <p className="font-semibold">
            ✉️ support@example.com
          </p>

          <p className="text-muted-foreground">
            Make sure to include the email address you used when subscribing.
          </p>

          <ul className="list-disc ml-4 space-y-1">
            <li>Write subject: <strong>Unsubscribe Request</strong></li>
            <li>Mention your email id</li>
            <li>We will remove you within 24–48 hours</li>
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  </div>
)}

          </motion.div>
        )}
      </motion.div>
    </section>
  )
}

export default Subscribe
