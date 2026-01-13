"use client";

import {
  Leaf,
  Users,
  Scale,
  Lightbulb,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

/* DATA */
const pillars = [
  {
    title: "Environment",
    description:
      "We reduce our carbon footprint, implement green technologies, and promote energy efficiency across all projects.",
    icon: Leaf,
  },
  {
    title: "Social Responsibility",
    description:
      "Supporting communities through education, digital literacy, and inclusive technology programs.",
    icon: Users,
  },
  {
    title: "Governance",
    description:
      "Strong ethical practices, transparency, and compliance with global IT standards.",
    icon: Scale,
  },
  {
    title: "Innovation",
    description:
      "Developing solutions that are not only efficient but also sustainable for the long term.",
    icon: Lightbulb,
  },
];

/* ANIMATION VARIANTS */
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function SusPillar() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* HEADING */}
        {/* <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E38B1]">
            Our Sustainability Pillars
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Driving long-term impact through responsibility, innovation,
            and ethical governance.
          </p>
        </div> */}

        {/* GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -6 }}
              >
                <Card
                  className="
                    h-full
                    border border-gray-200
                    rounded-xl
                    transition-all duration-300
                    hover:shadow-lg
                  "
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    
                    {/* ICON */}
                    <div
                      className="
                        mb-5 flex h-12 w-12 items-center justify-center
                        rounded-lg bg-[#0E38B1]/10
                      "
                    >
                      <Icon className="h-6 w-6 text-[#0E38B1]" />
                    </div>

                    {/* TITLE */}
                    <h3 className="text-lg font-semibold text-[#0E38B1] mb-3">
                      {pillar.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-sm text-gray-600 leading-relaxed flex-grow">
                      {pillar.description}
                    </p>

                    {/* HOVER ACCENT */}
                    <span
                      className="
                        mt-6 block h-[2px] w-0 bg-[#0E38B1]
                        transition-all duration-300
                        group-hover:w-full
                      "
                    />
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
