"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Brain, ShieldCheck, Cloud, Triangle } from "lucide-react"
import { motion, Variants } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const researchAreas = [
  {
    title: "AI & Machine Learning",
    desc: "Building intelligent systems that automate, predict, and optimize real-world business challenges.",
    icon: Brain,
  },
  {
    title: "Cybersecurity Research",
    desc: "Developing advanced protection models to secure businesses from digital threats.",
    icon: ShieldCheck,
  },
  {
    title: "Cloud Innovation",
    desc: "Creating scalable cloud-based solutions that ensure performance, reliability, and global accessibility.",
    icon: Cloud,
  },
  {
    title: "Future Technologies",
    desc: "Innovating with next-gen tools including blockchain, automation, and smart integrations.",
    icon: Triangle,
  },
]

/* Animation Variants */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export default function ResearchInnovation() {
  return (
    <section className="py-24 pt-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch"
        >
          {researchAreas.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="relative h-full group"
            >
              {/* Glow Border */}
              <motion.div
                variants={{
                  rest: { opacity: 0 },
                  hover: { opacity: 1 },
                }}
                transition={{ duration: 0.3 }}
                className="
                  absolute inset-0 rounded-xl
                  bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600
                  blur-lg opacity-40
                "
              />

              {/* Card Wrapper */}
              <motion.div
                variants={{
                  rest: { y: 0 },
                  hover: { y: -6 },
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative h-full"
              >
                <Card
                  className="
                    h-full
                    border border-[#0E38B1]
                    rounded-xl
                    text-center
                    bg-background
                    hover:shadow-2xl
                    transition-shadow
                  "
                >
                  <CardContent className="flex h-full flex-col items-center justify-center p-6 sm:p-8">

                    {/* Icon */}
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-blue-50 text-[#0E38B1]">
                      <item.icon size={28} />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-[#0E38B1] mb-2">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                      {item.desc}
                    </p>

                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Text */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold text-[#0E38B1]">
            Shaping Tomorrow Together
          </h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl mx-auto">
            At BISWASS, innovation is the foundation of every product,
            strategy, and solution we build for the world.
          </p>
        </div>

        {/* Contact */}
        <div className="mt-12 text-center">
          <h4 className="text-lg font-semibold text-[#0E38B1]">
           <Link href="/contact">
            <Button
            size="lg"
            className="
              bg-[#0E38B1] text-white
              hover:bg-[#0E38B1]/90
              px-8 py-6 text-base font-semibold
            "
          >
            Contact us
          </Button>
          </Link>
          
           
          </h4>
          
          
        </div>

      </div>
    </section>
  )
}
