"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  badge?: string;        // "Our Services"
  title?: ReactNode;         // main heading
  subtitle?: string;     // optional description
  center?: boolean;      // center / left alignment
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  center = true,
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-16 ${
        center ? "text-center" : "text-left"
      }`}
    >
      {/* BADGE */}
      {badge && (
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-primary"
        >
          {badge}
        </motion.span>
      )}

      {/* TITLE */}
      {title &&(
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-5 text-3xl md:text-4xl font-extrabold leading-tight text-gray-900"
      >
        {title}
      </motion.h2>
      )}

      {/* SUBTITLE */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className={`mt-5 max-w-3xl ${
            center ? "mx-auto" : ""
          } text-base md:text-lg text-gray-600`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
