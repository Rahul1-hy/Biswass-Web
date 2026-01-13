"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Cloud, Bot, Puzzle } from "lucide-react";
import { motion } from "framer-motion";

const platforms = [
  {
    title: "Cloud Infra Platform",
    desc: "Deploy, scale & manage cloud workloads on BISWASS cloud.",
    icon: Cloud,
  },
  {
    title: "AI Model Engine",
    desc: "Train, fine-tune & deploy AI models securely.",
    icon: Bot,
  },
  {
    title: "Identity Platform",
    desc: "Authentication, SSO & user identity for apps.",
    icon: Puzzle,
  },
];

export default function PlatformSuite() {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl md:text-3xl font-semibold text-[#0E38B1] mb-12">
          BISWASS Platform Suite
        </h2>

        {/* GRID */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {platforms.map((platform, index) => (
            <motion.div key={index} className="h-full" whileHover={{ y: -6 }}>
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
                {/* FLEX COLUMN + CENTER */}
                <CardContent className="flex h-full flex-col items-center justify-center p-8">
                  {/* ICON */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-blue-50 text-[#0E38B1]">
                    <platform.icon size={28} />
                  </div>

                  {/* TITLE */}
                  <h3 className="text-lg font-semibold text-[#0E38B1] mb-2">
                    {platform.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                    {platform.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
