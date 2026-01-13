"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Rocket, Building2, Code2 } from "lucide-react";
import { motion, Variants } from "framer-motion";

const users = [
  {
    title: "For Startups",
    desc: "Launch faster with ready-to-use SaaS modules and APIs.",
    icon: Rocket,
  },
  {
    title: "For Enterprise",
    desc: "Scale securely with AI, cloud and automation tools.",
    icon: Building2,
  },
  {
    title: "For Developers",
    desc: "Integrate APIs, SDKs, auth and AI in minutes.",
    icon: Code2,
  },
];

/* Animations (same as previous sections) */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.18 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function WhoUsesPlatforms() {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-2xl md:text-3xl font-semibold text-[#0E38B1] mb-12"
        >
          Who Uses Our Platforms?
        </motion.h2>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch"
        >
          {users.map((item, index) => (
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
                <CardContent className="flex h-full flex-col items-center justify-center p-8">
                  {/* Icon */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-blue-50 text-[#0E38B1]">
                    <item.icon size={28} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-[#0E38B1] mb-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs text-center">
                    {item.desc}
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
