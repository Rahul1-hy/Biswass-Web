"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function ExploreTechnologyCTA() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-semibold text-[#0E38B1]"
        >
          Explore Our Technology
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-3 text-sm md:text-base text-muted-foreground max-w-xl mx-auto"
        >
          Discover how BISWASS products and platforms empower modern businesses.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-6"
        >
          <Button
            size="lg"
            className="bg-[#0E38B1] hover:bg-[#0b2fa3] text-white px-8"
          >
            Contact Us
          </Button>
        </motion.div>

      </div>
    </section>
  )
}
