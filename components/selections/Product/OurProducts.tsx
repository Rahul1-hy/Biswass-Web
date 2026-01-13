"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Camera, ShieldCheck, BarChart3, FileText } from "lucide-react";
import { motion, Variants } from "framer-motion"

const products = [
  {
    title: "Snappzy",
    desc: "A modern photography delivery & management platform.",
    icon: Camera,
  },
  {
    title: "SecureWall",
    desc: "Cybersecurity threat detection & real-time defense engine.",
    icon: ShieldCheck,
  },
  {
    title: "BIS CRM",
    desc: "A lightweight CRM to handle leads, clients & automation.",
    icon: BarChart3,
  },
  {
    title: "InvoiceX",
    desc: "Smart billing and PDF invoicing tool for businesses.",
    icon: FileText,
  },
];

/* Animation Variants */
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function OurProducts() {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">


        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-2xl md:text-3xl font-semibold text-[#0E38B1] mb-10 sm:mb-12"
        >
          Our Products
        </motion.h2>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-4 items-stretch"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <Card
                className="
                  h-full
                  border border-[#0E38B1]
                  rounded-xl
                  text-center
                  hover:shadow-xl
                  transition-shadow
                "
              >
                <CardContent className="flex h-full flex-col items-center justify-center p-6 sm:p-8">
                  {/* Icon */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-blue-50 text-[#0E38B1]">
                    <product.icon size={28} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-[#0E38B1] mb-2">
                    {product.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                    {product.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
