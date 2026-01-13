"use client";

import { motion } from "framer-motion";
import { Server, GraduationCap, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

/* DATA */
const projects = [
  {
    title: "Green Data Centers",
    description:
      "Optimized energy consumption and reduced emissions in our IT infrastructure.",
    icon: Server,
  },
  {
    title: "Community IT Training",
    description:
      "Providing technology education to underprivileged students and professionals.",
    icon: GraduationCap,
  },
  {
    title: "Paperless Processes",
    description:
      "Minimizing paper use across all departments and promoting digital documentation.",
    icon: FileText,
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

export default function SusProject() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* HEADING */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E38B1]">
            Key Initiatives
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Practical initiatives driving measurable sustainability impact
            across our operations and communities.
          </p>
        </div>

        {/* GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => {
            const Icon = project.icon;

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
                      {project.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-sm text-gray-600 leading-relaxed flex-grow">
                      {project.description}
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
