"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import CTASection from "../common/CTASection";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function JourneyMoments() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Our Journey Through Moments
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            A visual glimpse into our growth — from our early days to the team,
            culture, and milestones that shaped BISWASS IT Services into what it
            is today. Every photo reflects our dedication, teamwork, and the
            passion that drives us forward.
          </p>
        </motion.div>

        {/* IMAGES GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {["/img/about/1.png", "/img/about/2.png", "/img/about/3.png"].map(
            (src, i) => (
              <motion.div key={i} variants={item}>
                <Card className="group relative overflow-hidden rounded-2xl shadow-lg border-1 border-primary pt-0 pb-0">
                  <Image
                    src={src}
                    alt="Journey moment"
                    width={500}
                    height={350}
                    className="
                    w-full h-64 object-cover
                    transition-transform duration-700 ease-out
                    group-hover:scale-110
                  "
                  />
                  <div
                    className="
                  absolute inset-0 bg-black/0
                  transition-colors duration-500
                  group-hover:bg-black/10
                "
                  />
                </Card>
              </motion.div>
            )
          )}
        </motion.div>

        {/* CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-primary">
            Want to work with us?
          </h3>
          <p className="mt-3 text-muted-foreground">
            We love collaborating with businesses and individuals who believe
            in innovation.
          </p>

          <Button className="mt-8 px-8 py-6 text-base">
            Contact Us
          </Button>
        </motion.div> */}
        <CTASection
          title="Want to work with us?"
          description="We love collaborating with businesses and individuals who believe in innovation."
          primaryLabel="Contact Us"
          primaryHref="/contact"
        />
      </div>
    </section>
  );
}
