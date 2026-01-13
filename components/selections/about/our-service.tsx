"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import{ Briefcase } from "lucide-react"

export default function OurService() {
  /* PARALLAX */
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const x = useTransform(mouseX, [-50, 50], [-15, 15])
  const y = useTransform(mouseY, [-50, 50], [-15, 15])

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT – NEON PARALLAX BLOCK */}
          <div
            onMouseMove={handleMouseMove}
            className="relative"
          >
            {/* NEON BORDER */}
            <motion.div
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute inset-0 rounded-3xl bg-[linear-gradient(120deg,#2563eb,#38bdf8,#2563eb)] bg-[length:300%_300%] blur-xl opacity-60"
            />

            {/* MAIN BLUE CARD */}
            <motion.div
              style={{ x, y }}
              className="relative h-[440px] rounded-3xl overflow-hidden border border-blue-400/40 bg-blue-700/80"
            >
              <Image
                src="/img/service/city.png"
                alt="Service"
                fill
                className="object-cover"
              />
            
            </motion.div>

            {/* GLASS CARD – TOP */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              whileHover={{ scale: 1.08 }}
              className="absolute -top-8 -left-8 backdrop-blur-xl bg-white/20 border border-white/30 p-3 rounded-xl shadow-2xl"
            >
              <Image
                src="/img/service/security.png"
                alt="Security"
                width={120}
                height={120}
                className="rounded-lg"
              />
            </motion.div>

            {/* GLASS CARD – BOTTOM */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              whileHover={{ scale: 1.08 }}
              className="absolute -bottom-12 right-10 backdrop-blur-xl bg-white/20 border border-white/30 p-3 rounded-xl shadow-2xl"
            >
              <Image
                src="/img/service/ai.png"
                alt="AI"
                width={160}
                height={120}
                className="rounded-lg"
              />
            </motion.div>

            {/* EXPERIENCE BADGE */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-16 right-10 bg-blue-700 text-white px-6 py-4 rounded-2xl shadow-xl"
            >
              <p className="text-1xl font-bold">Proven</p>
              <p className="text-sm">Industry<br />Experience</p>
            </motion.div>
          </div>

          {/* RIGHT – CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-primary">
            {/* < Briefcase size={16} /> */}
             Our Service
            </span>

            <h2 className="mt-3 text-4xl font-bold leading-tight">
              Empower Your Business With <br />
              Our Comprehensive IT Solutions
            </h2>

            <p className="mt-6 text-muted-foreground">
              We deliver secure, scalable and innovative IT solutions
              that accelerate growth and digital transformation.
            </p>

            {/* ANIMATED PROGRESS */}
            <div className="mt-10 space-y-6">

              <div>
                <div className="flex justify-between mb-2 font-medium">
                  <span>IT Consulting</span>
                  <span>100%</span>
                </div>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1.5 }}
                  viewport={{ once: true }}
                  className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2 font-medium">
                  <span>Cyber Security</span>
                  <span>98%</span>
                </div>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "98%" }}
                  transition={{ duration: 1.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                />
              </div>

            </div>

            {/* ANIMATED BUTTON */}
            <Link href="/contact">
              <motion.div
                animate={{ boxShadow: ["0 0 0px #2563eb", "0 0 25px #38bdf8", "0 0 0px #2563eb"] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="inline-block mt-12 rounded-md"
              >
                <Button className="bg-primary hover:bg-blue-800 px-8 py-6 text-lg">
                  Contact Us →
                </Button>
              </motion.div>
            </Link>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
