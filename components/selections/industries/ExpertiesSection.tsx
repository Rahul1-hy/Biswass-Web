"use client";

import { Card } from "@/components/ui/card";
import {
  Cloud,
  ShieldCheck,
  Bot,
  Smartphone,
  BarChart3,
  Code2,
} from "lucide-react";
import { motion } from "framer-motion";

const expertise = [
  { title: "Cloud Migration & Architecture", icon: Cloud },
  { title: "Enterprise Cybersecurity", icon: ShieldCheck },
  { title: "AI & Automation", icon: Bot },
  { title: "Mobile & Web Applications", icon: Smartphone },
  { title: "Data Analytics & Insights", icon: BarChart3 },
  { title: "Custom Software Development", icon: Code2 },
];

export default function ExpertiseSection() {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#0E38B1] dark:text-blue-400">
          Our Expertise Across Industries
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-3xl text-gray-600 dark:text-gray-400">
          With deep technical knowledge and real-world experience, we build
          modern, future-ready solutions tailored to each sector.
        </p>

        {/* Grid */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="h-full"
              >
                {/* Gradient Border Wrapper */}
                <div className="group relative h-full rounded-2xl p-[1.5px]
                  bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700
                  hover:from-blue-400 hover:to-blue-600
                  transition-all duration-300">

                  <Card
                    className="flex h-full items-center gap-4 rounded-2xl
                    bg-white dark:bg-[#0B1220]
                    px-6 py-7 text-left
                    text-[#0E38B1] dark:text-blue-300
                    transition-all duration-300
                    group-hover:shadow-[0_0_25px_rgba(37,99,235,0.45)]"
                  >
                    {/* Icon */}
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center
                      rounded-xl bg-blue-50 dark:bg-blue-950
                      transition-transform duration-300
                      group-hover:rotate-12"
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    {/* Text */}
                    <span className="font-medium leading-snug">
                      {item.title}
                    </span>
                  </Card>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
