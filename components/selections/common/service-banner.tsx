"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
}

export default function ServiceBanner({ title, subtitle }: Props) {
  return (
    <section className="relative w-full">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24 text-center ">
        
        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="
            text-3xl sm:text-4xl lg:text-5xl
            font-extrabold
            text-[#0E38B1]
          "
        >
          {title}
        </motion.h1>

        {/* SUBTITLE */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="
              mt-5
              max-w-3xl mx-auto
              text-base sm:text-lg lg:text-xl
               text-gray-600
              leading-relaxed
            "
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
