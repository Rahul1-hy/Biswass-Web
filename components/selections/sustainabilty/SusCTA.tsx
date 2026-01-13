"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function SusCTA() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-4xl px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-3xl sm:text-4xl font-extrabold text-[#0E38B1]"
        >
          Join Us in Making a Difference
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed"
        >
          We are always looking for partners, clients, and professionals who
          share our vision for sustainable technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Button
            size="lg"
            className="
              bg-[#0E38B1] text-white
              hover:bg-[#0E38B1]/90
              px-8 py-6 text-base font-semibold
            "
          >
            Learn More
          </Button>
        </motion.div>

      </div>
    </section>
  );
}
