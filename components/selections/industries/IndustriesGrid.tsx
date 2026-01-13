"use client";

import {
  Laptop,
  Landmark,
  ShoppingCart,
  HeartPulse,
  Truck,
  GraduationCap,
  Factory,
  Rocket,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { motion } from "framer-motion";

const industries = [
  {
    title: "Information Technology",
    desc: "End-to-end IT solutions including software development, automation, cloud, and cybersecurity.",
    icon: Laptop,
  },
  {
    title: "Banking & Finance",
    desc: "Secure digital systems, fraud prevention, KYC automation, and financial applications.",
    icon: Landmark,
  },
  {
    title: "E-Commerce & Retail",
    desc: "Scalable storefronts, user experience optimization, logistics integrations, and automation.",
    icon: ShoppingCart,
  },
  {
    title: "Healthcare",
    desc: "HIPAA-ready systems, patient platforms, telemedicine, and secure data management.",
    icon: HeartPulse,
  },
  {
    title: "Logistics & Supply Chain",
    desc: "Real-time tracking, fleet management, warehouse automation, and workflow optimization.",
    icon: Truck,
  },
  {
    title: "Education & E-Learning",
    desc: "Learning management systems, virtual classrooms, and digital examination platforms.",
    icon: GraduationCap,
  },
  {
    title: "Manufacturing",
    desc: "IoT integration, production automation, and quality monitoring solutions.",
    icon: Factory,
  },
  {
    title: "Startups & Innovators",
    desc: "Idea-to-product development with rapid MVP building and scalable tech architecture.",
    icon: Rocket,
  },
];

export default function IndustriesGrid() {
  return (
    <>

      {/* GRID */}
      <section className="py-20 pt-0">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="h-full"
                >
                  {/* Gradient Border */}
                  <div
                    className="group relative h-full rounded-2xl p-[1.5px]
                    bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700
                    transition-all duration-300"
                  >
                    <Card
                      className="flex h-full flex-col rounded-2xl
                      bg-white dark:bg-[#0B1220]
                      transition-all duration-300
                      group-hover:shadow-[0_0_30px_rgba(37,99,235,0.45)]"
                    >
                      <CardHeader className="flex flex-col items-center gap-4 pt-8">
                        {/* ICON */}
                        <div
                          className="flex h-14 w-14 items-center justify-center
                          rounded-xl bg-blue-50 dark:bg-blue-950
                          transition-transform duration-300
                          group-hover:rotate-12"
                        >
                          <Icon className="h-7 w-7 text-[#1d4ed8] dark:text-blue-400" />
                        </div>

                        <CardTitle className="text-center text-[#1d4ed8] dark:text-blue-400 text-base font-semibold">
                          {item.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="pb-8">
                        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400 text-center">
                          {item.desc}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
