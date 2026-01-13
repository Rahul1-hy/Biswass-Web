"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Subscribe from "../find-a-job/Subscribe";

/* DATA */
const updates = [
  {
    title: "BISWASS launches new AI-driven platform",
    date: "Nov 25, 2025",
    description:
      "Our new AI-driven platform aims to enhance automation in IT solutions across industries.",
  },
  {
    title: "Company achieves ISO 27001 certification",
    date: "Nov 20, 2025",
    description:
      "BISWASS IT Services is now officially ISO 27001 certified for information security management.",
  },
  {
    title: "Community IT training program completed successfully",
    date: "Nov 15, 2025",
    description:
      "We successfully completed our first batch of digital literacy training for underprivileged students.",
  },
];

export default function UpdatesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* NEWS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          {updates.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full border border-gray-200 shadow-sm hover:shadow-md transition">
                <CardContent className="p-6 text-center">

                  <h3 className="text-base font-semibold text-[#0E38B1] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-500 mb-4">
                    {item.date}
                  </p>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* NEWSLETTER CTA */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0E38B1]">
            Want to receive updates?
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            Subscribe to our newsletter to get the latest news delivered to your inbox.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              className="max-w-xs"
            />
            <Button className="bg-[#0E38B1] hover:bg-[#0E38B1]/90">
              Subscribe
            </Button>
          </div>
        </motion.div> */}
        <Subscribe/>

      </div>
    </section>
  );
}
