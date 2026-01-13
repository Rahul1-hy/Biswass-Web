"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
}

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
}

export default function AboutJourney() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6 space-y-28">

        {/* ================== ROW 1 ================== */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* TEXT */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0E38B1] mb-5">
              Where It Began
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-4">
              BISWASS IT Services started with a simple mission — to build
              meaningful digital products that solve real-world problems.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              What started as a small team with big dreams has grown into a
              full-fledged technology company serving clients across India
              and beyond.
            </p>
          </motion.div>

          {/* IMAGE WITH HOVER ZOOM */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="group relative overflow-hidden rounded-2xl border-none shadow-lg ring-8 ring-[#0E38B1]/90 pt-0 pb-0">
              
              {/* IMAGE */}
              <Image
                src="/img/about/wib.png"
                alt="Where it began"
                width={700}
                height={450}
                className="
                  w-full h-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-110
                "
              />

              {/* DARK OVERLAY */}
              <div className="
                pointer-events-none absolute inset-0
                bg-black/0
                transition-colors duration-700
                group-hover:bg-black/10
              " />
            </Card>
          </motion.div>
        </div>

        {/* ================== ROW 2 ================== */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* IMAGE WITH HOVER ZOOM */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:order-1 order-2"
          >
            <Card className="group relative overflow-hidden rounded-2xl border-none shadow-lg ring-8 ring-[#0E38B1]/90 pt-0 pb-0">

              <Image
                src="/img/about/gwp.png"
                alt="Growing with purpose"
                width={700}
                height={550}
                className="
                  w-full h-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-110
                "
              />

              <div className="
                pointer-events-none absolute inset-0
                bg-black/0
                transition-colors duration-700
                group-hover:bg-black/10
              " />
            </Card>
          </motion.div>

          {/* TEXT */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:order-2 order-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0E38B1] mb-5">
              Growing with Purpose
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              As our clients and responsibilities grew, so did our
              capabilities. We expanded into product development,
              cybersecurity, UI/UX design, automation, cloud solutions and
              full-scale enterprise technology.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
