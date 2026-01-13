"use client";

import {
  FileText,
  ShieldCheck,
  BadgeCheck,
  RefreshCcw,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { motion } from "framer-motion";

/* DATA */
const steps = [
  {
    icon: FileText,
    title: "Documentation Review",
    desc: "Documentation & Compliance Review",
  },
  {
    icon: ShieldCheck,
    title: "Security Audits",
    desc: "Technical & Security Audits",
  },
  {
    icon: BadgeCheck,
    title: "Certification Approval",
    desc: "External Certification Approval",
  },
  {
    icon: RefreshCcw,
    title: "Continuous Renewal",
    desc: "Continuous Improvement & Renewal",
  },
];

export default function CertificationProcess() {
  return (
    <>
      {/* HEADING */}
      <section className="py-16 bg-white dark:bg-background">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#0E38B1] dark:text-blue-400">
            Our Certification Process
          </h1>

          <p className="mt-5 text-lg md:text-xl text-gray-700 dark:text-gray-400 leading-relaxed">
            Every certification earned by BISWASS goes through strict evaluation,
            compliance checks, and continuous audits.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="py-20 bg-white dark:bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="h-full"
                >
                  {/* Gradient Border */}
                  <div
                    className="group relative h-full rounded-2xl p-[1.5px]
                    bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700"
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
