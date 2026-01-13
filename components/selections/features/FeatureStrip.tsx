"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

export default function FeatureStrip() {
  return (
    <section className="relative -mt-20 z-30 pb-20">
      {/*                       👆 extra bottom space */}
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="grid gap-6 p-8 sm:grid-cols-2 lg:grid-cols-4">
              <Feature title="Innovation Driven" desc="Modern tech solutions." />
              <Feature title="Future-Ready IT" desc="Scalable architecture." />
              <Feature title="Proven Track Record" desc="Trusted worldwide." />
              <Feature title="Reliable Support Team" desc="Always available." />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div variants={fadeUp} className="flex gap-4">
      <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
        <Check className="h-5 w-5" />
      </div>
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm text-gray-600">{desc}</p>
      </div>
    </motion.div>
  );
}
