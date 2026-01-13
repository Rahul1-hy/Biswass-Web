"use client";

import React from "react";
import Link from "next/link";
import { RadioTower, StoreIcon } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0 },
};

const Vission: React.FC = () => {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

          {/* LEFT : IMAGE COLLAGE */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {/* BIG IMAGE */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
              className="col-span-2 overflow-hidden rounded-2xl"
            >
              <img
                src="/img/vision/team-vision.png"
                alt="Our Team Vision"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* SMALL IMAGE 1 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden rounded-2xl"
            >
              <img
                src="/img/vision/team-collaboration.png"
                alt="Team collaboration"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* SMALL IMAGE 2 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden rounded-2xl"
            >
              <img
                src="/img/vision/innvoation.png"
                alt="Innovation discussion"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* RIGHT : CONTENT */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-primary">
              Our Vision
            </span>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
              Empowering Tomorrow: Our Vision at BISWASS
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-8">
              At BISWASS IT Services, our vision is to empower businesses
              globally through smart, secure, and scalable technology solutions.
              We aim to build a future where every company — from startups to
              enterprises — can leverage innovation, automation, and digital
              intelligence to grow faster and operate smarter. Our mission is to
              become a trusted global technology partner, delivering
              transformation that elevates businesses and drives long-term
              impact.
            </p>

            {/* FEATURES */}
            <motion.div
              variants={{
                show: {
                  transition: { staggerChildren: 0.2 },
                },
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-6 mb-10"
            >
              {/* Item 1 */}
              <motion.div variants={fadeUp} className="flex gap-4 items-start group">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                  <RadioTower size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Banking & Financial Services
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Build a reliable and secure network infrastructure that
                    supports your business operations and enables seamless
                    performance.
                  </p>
                </div>
              </motion.div>

              {/* Item 2 */}
              <motion.div variants={fadeUp} className="flex gap-4 items-start group">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                  <StoreIcon size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Managed IT Services
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Focus on your core business activities while we take care of
                    your IT needs with reliable and scalable managed IT
                    services.
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-white font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
              >
                Contact us
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-45">
                  →
                </span>
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Vission;
