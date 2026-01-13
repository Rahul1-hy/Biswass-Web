"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

const TOTAL_TIME = 15 // seconds

export default function ThankYouPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const name = searchParams.get("name") || "there"

  const [secondsLeft, setSecondsLeft] = useState(TOTAL_TIME)
  const [cancelled, setCancelled] = useState(false)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (cancelled) return

    // ⏱ Countdown
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => prev - 1)
    }, 1000)

    // 🔁 Auto redirect
    timeoutRef.current = setTimeout(() => {
      router.push("/")
    }, TOTAL_TIME * 1000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [router, cancelled])

  const cancelRedirect = () => {
    setCancelled(true)
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }

  const progress = ((TOTAL_TIME - secondsLeft) / TOTAL_TIME) * 100

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#f8faff] to-white px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-md w-full text-center bg-white rounded-2xl shadow-xl p-10"
      >
        {/* ICON */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-6"
        >
          <CheckCircle className="h-16 w-16 text-green-500" />
        </motion.div>

        {/* TITLE */}
        <h1 className="text-3xl font-extrabold text-[#0E38B1]">
          Thank You, {name}! 👋
        </h1>

        {/* SUBTITLE */}
        <p className="mt-3 text-muted-foreground">
          Your message has been sent successfully.  
          Our team will get back to you shortly.
        </p>

        {/* PROGRESS BAR */}
        {!cancelled && (
          <div className="mt-6">
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.5 }}
                className="h-full rounded-full bg-gradient-to-r from-[#0E38B1] via-blue-500 to-indigo-500"
              />
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Redirecting to home in{" "}
              <strong>{secondsLeft}s</strong>
            </p>
          </div>
        )}

        {/* ACTION BUTTONS */}
        <div className="mt-8 space-y-3 ">
          <Link href="/">
            <Button size="lg" className="w-full">
              Back to Home
            </Button>
          </Link>

          {/* {!cancelled && (
            <Button
              variant="outline"
              className="w-full flex gap-2"
              onClick={cancelRedirect}
            >
              <XCircle size={16} />
              Cancel Auto Redirect
            </Button>
          )} */}
        </div>
      </motion.div>
    </div>
  )
}
