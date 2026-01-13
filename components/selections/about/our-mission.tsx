"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function OurMission() {
  /* Parallax */
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const x = useTransform(mouseX, [-50, 50], [-12, 12])
  const y = useTransform(mouseY, [-50, 50], [-12, 12])

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-primary">
              
              Our Mission
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight">
              Innovating for <br />
              Success: Our <br />
              Technology Mission
            </h2>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              At Biswass IT Services, our mission is clear: to transform the
              digital landscape by providing cutting-edge technology solutions
              that accelerate growth, enhance efficiency, and promote
              sustainable success for our clients.
            </p>

            <p className="mt-4 text-muted-foreground leading-relaxed">
              Through customized IT solutions and steadfast commitment to
              excellence, we aim to be the catalyst for positive
              transformation in the digital world.
            </p>

            {/* Animated Button */}
            <Link href="/contact">
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 0px #2563eb",
                    "0 0 25px #38bdf8",
                    "0 0 0px #2563eb",
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="inline-block mt-10 rounded-md"
              >
                <Button className="bg-primary hover:bg-blue-800 px-8 py-6 text-lg">
                  Contact us →
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* RIGHT IMAGE STACK */}
          <div
            onMouseMove={handleMouseMove}
            className="relative"
          >
            {/* Neon Border */}
            <motion.div
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute inset-0 rounded-3xl bg-[linear-gradient(120deg,#2563eb,#38bdf8,#2563eb)] bg-[length:300%_300%] blur-xl opacity-60"
            />

            {/* Main Image */}
            <motion.div
              style={{ x, y }}
              className="relative h-[420px] rounded-3xl overflow-hidden border border-blue-400/40"
            >
              <Image
                src="/img/mission/world.png"
                alt="Mission"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Floating Image – Top */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              whileHover={{ scale: 1.08 }}
              className="absolute -top-8 right-6 backdrop-blur-xl bg-white/20 border border-white/30 p-2 rounded-xl shadow-2xl"
            >
              <Image
                src="/img/mission/server.png"
                alt="Server"
                width={160}
                height={120}
                className="rounded-lg"
              />
            </motion.div>

            {/* Floating Image – Bottom */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              whileHover={{ scale: 1.08 }}
              className="absolute -bottom-12 left-8 backdrop-blur-xl bg-white/20 border border-white/30 p-2 rounded-xl shadow-2xl"
            >
              <Image
                src="/img/mission/team.png"
                alt="Team"
                width={180}
                height={130}
                className="rounded-lg"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
