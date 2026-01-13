"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

/* ANIMATION VARIANTS */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const float = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function HomePageHero() {
  return (
    <main className="relative bg-[#F5F7FB]  pt-0">
      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-6 pt-10 pb-30 overflow-hidden">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p
              variants={fadeUp}
              className="mb-4 flex items-center gap-2 text-sm font-medium text-primary"
            >
              Get Real, Work-Ready IT Products & Services — FREE

            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl xl:text-6xl"
            >
              Empower Your <br />
              Business Growth <br />
              Using FREE <br />
              Work-Ready IT <span className="text-primary">Services</span>


            </motion.h1>

           <motion.p variants={fadeUp} className="mt-6 max-w-xl text-gray-600">
            For small businesses and MSMEs, we provide real, work-ready IT solutions
            including FREE or low-cost billing software, simple system setup, and
            operational support — helping you manage accounts, save time, and run your
            business more efficiently.
          </motion.p>


            {/* CTA */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/products-deals">
                  <Button size="lg" className="gap-2">
                    Explore Products & Deals
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div whileHover={{ x: 6 }}>
                <Dialog>
  <DialogTrigger asChild>
    <Button
      variant="ghost"
      size="lg"
      className="text-primary hover:bg-primary/10"
    >
      See How To Get FREE Products →
    </Button>
  </DialogTrigger>

  <DialogContent className="max-w-2xl">
    <DialogHeader>
      <DialogTitle>How You Can Get FREE or Low-Cost IT Products</DialogTitle>
      <DialogDescription>
        A simple process designed for small businesses and MSMEs
      </DialogDescription>
    </DialogHeader>

    <div className="space-y-4 text-sm text-muted-foreground">
      <p>✅ Step 1: Explore our business-ready IT products and platform deals</p>
      <p>✅ Step 2: Share your basic business needs like billing or daily operations</p>
      <p>✅ Step 3: Get FREE or low-cost IT products suitable for your business</p>
      <p>✅ Step 4: Start using the tools with simple setup and optional guidance</p>
    </div>

    <div className="pt-4">
      <Link href="/products-deals">
        <Button className="w-full gap-2">
          Explore FREE & Low-Cost Products
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </div>
  </DialogContent>
</Dialog>

              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative "
          >
            {/* Experience badge */}
            <motion.div
              variants={float}
              animate="animate"
              className="absolute right-0 -top-4 z-10 rounded-xl bg-white px-4 py-3 shadow-md"
            >
              <div className="flex items-start gap-2">
                <Image
                  src="/img/logo/logo.png"
                  alt="Logo"
                  width={28}
                  height={28}
                  className="shrink-0"
                  priority
                />
                <p className="text-sm font-semibold text-primary leading-tight">
                FREE & <br /> Practical IT Support
                </p>

              </div>
            </motion.div>

            <div className="flex justify-center md:justify-end">
              <div className="relative w-full max-w-md aspect-[5/6] rounded-2xl bg-primary overflow-hidden bottom-0">
                <Image
                  src="/img/home/hero3-rajesss.png"
                  alt="IT Professional"
                  fill
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="relative z-10 object-contain object-bottom"
                  priority
                />
              </div>
            </div>

            {/* Floating card (TEXT UNCHANGED) */}
            <motion.div
              variants={float}
              animate="animate"
              className="absolute -bottom-10 left-0 w-[280px] z-40"
            >
              <Card className="shadow-xl">
                <CardContent className="p-4 text-sm flex gap-3 items-start">
                  <Image
                    src="/img/logo/logo.png"
                    alt="Logo"
                    width={20}
                    height={20}
                    className="shrink-0"
                    priority
                  />
                  <div>
                  Trusted by small businesses <b>nationwide, </b>
                  get FREE IT products & services with <b>BISWASS</b>. Start today!
                </div>

                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
