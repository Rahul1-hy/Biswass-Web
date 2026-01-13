"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import testimonials from "./testimonnials"; // ✅ CORRECT DATA IMPORT
import SectionHeader from "../common/SectionHeader";

export default function TestimonialsSection() {
  // ✅ SAFETY GUARD (no runtime crash)
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => (prev + 1) % testimonials.length);
  }, [isAnimating]);

  const prevTestimonial = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  }, [isAnimating]);

  /* AUTO SLIDE */
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

  /* KEYBOARD NAV */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextTestimonial();
      if (e.key === "ArrowLeft") prevTestimonial();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [nextTestimonial, prevTestimonial]);

  return (
    <section className="py-24 from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <SectionHeader
          badge="Trusted by Businesses Worldwide"
          title={<>
          Feedback from clients who’ve <br/>
          experienced our work first-hand.
          </>}
          />
            
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          </h2>
        </motion.div>

        {/* CARD */}
        <div className="relative">
          <motion.div
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 6, repeat: Infinity }}
            // className="absolute inset-0 rounded-3xl
            //   bg-[linear-gradient(120deg,#2563eb,#38bdf8,#2563eb)]
            //   bg-[length:300%_300%] blur-xl opacity-30"
          />

          <div className="relative bg-white/70 backdrop-blur-xl rounded-3xl border shadow-xl
            p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* LEFT */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Quote className="text-primary" />
                <h3 className="text-2xl font-bold">
                  What Our Clients Are Saying
                </h3>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  onAnimationComplete={() => setIsAnimating(false)}
                  className="text-muted-foreground leading-relaxed mb-10"
                >
                  {testimonials[index].message}
                </motion.p>
              </AnimatePresence>

              {/* CLIENT */}
              <div className="flex items-center gap-4">
                <Image
                  src={testimonials[index].avatar}
                  alt={testimonials[index].name}
                  width={52}
                  height={52}
                  className="rounded-full"
                />

                <div className="flex-1">
                  <p className="font-semibold">
                    {testimonials[index].name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[index].role}
                  </p>
                </div>

                {/* NAV */}
                <div className="flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    disabled={isAnimating}
                    className="h-11 w-11 rounded-full border
                      flex items-center justify-center
                      hover:bg-primary hover:text-white
                      disabled:opacity-40"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    onClick={nextTestimonial}
                    disabled={isAnimating}
                    className="h-11 w-11 rounded-full border
                      flex items-center justify-center
                      hover:bg-primary hover:text-white
                      disabled:opacity-40"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <motion.div whileHover={{ scale: 1.03, y: -6 }}>
              <Image
                src={testimonials[index].image}
                alt="Client"
                width={420}
                height={520}
                className="rounded-2xl object-cover shadow-2xl"
              />
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
