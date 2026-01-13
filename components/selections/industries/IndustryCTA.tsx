"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function IndustryCTA() {
  return (
    <section className="py-24 bg-white dark:bg-background">
      <div className="mx-auto max-w-4xl px-6 text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-[#0E38B1] dark:text-blue-400"
        >
          Need a solution for your industry?
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400"
        >
          We specialize in building custom, high-performance digital solutions
          tailored to your business.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8"
        >
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-[#0E38B1] hover:bg-[#0B2F96]
              text-white px-8 py-6 text-base font-semibold
              shadow-lg hover:shadow-blue-500/30
              transition-all"
            >
              Contact Us
            </Button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
