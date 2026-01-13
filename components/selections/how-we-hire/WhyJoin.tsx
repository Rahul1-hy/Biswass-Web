"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const reasons = [
  "Learning Culture",
  "Flexible Work",
  "Innovation Driven",
  "Transparent Feedback",
];

/* Motion variants */
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

export default function WhyJoin() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">

        {/* HEADING */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0E38B1]">
            Why Join BISWASS?
          </h2>

          <p className="mt-4 max-w-3xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
            We value growth, innovation, and collaboration. Every team member
            gets the opportunity to make an impact and grow professionally.
          </p>
        </div>

        {/* GRID */}
        <div
          className="
            mt-12
            grid
            grid-cols-2
            lg:grid-cols-4
            gap-6
          "
        >
          {reasons.map((title, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <Card
                className="
                  rounded-xl
                  border border-gray-200
                  shadow-sm
                  transition-all duration-300
                  hover:border-[#0E38B1]
                  hover:shadow-md
                "
              >
                <CardContent className="py-6 sm:py-7 text-center">
                  <p className="text-sm sm:text-base font-medium text-gray-800">
                    {title}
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
