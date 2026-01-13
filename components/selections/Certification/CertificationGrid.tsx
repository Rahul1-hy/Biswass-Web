"use client";

import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/* DATA */
import {
  Building2,
  CreditCard,
  Award,
  Briefcase,
  IdCard,
  FileText,
} from "lucide-react";

const cerCard = [
  {
    title: "CIN Registration",
    desc: "CIN: U62013DL2025PTC444236 — Registered as a Private Limited Company under Indian Constitution.",
    icon: Building2,
  },
  {
    title: "GST Certification",
    desc: "GST No: 07AANCB3369D1ZM — Certified for Goods & Services Tax Compliance in India.",
    icon: CreditCard,
  },
  {
    title: "Startup India (DPIIT) Recognized",
    desc: "Officially recognized under the Startup India initiative by DPIIT.",
    icon: Award,
  },
  {
    title: "MSME (Udyam) Registered",
    desc: "Registered as a Micro, Small and Medium Enterprise under Udyam Registration.",
    icon: Briefcase,
  },
  {
    title: "PAN & TAN Compliant",
    desc: "Valid PAN & TAN issued by the Income Tax Department of India.",
    icon: IdCard,
  },
  {
    title: "MOA & AOA in place",
    desc: "Memorandum of Association and Articles of Association are legally documented and approved.",
    icon: FileText,
  },
];


export default function CertificationGrid() {
  return (
    <section className="py-20 bg-white dark:bg-background">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-8 sm:grid-cols-3">
          {cerCard.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                {/* GRADIENT BORDER */}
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
  );
}
