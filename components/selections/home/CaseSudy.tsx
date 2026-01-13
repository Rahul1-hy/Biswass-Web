"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "../common/SectionHeader";

const cards = [
  {
    img: "project-img1.png",
    title: "Enhancing Digital Access for a Growing Healthcare Organization",
    pdf: "/pdf/Building.pdf",
  },
  {
    img: "project-img2.png",
    title: "Smart Tech Integration for an Advancing Agriculture Group",
    pdf: "/pdf/End.pdf",
  },
  {
    img: "project-img3.png",
    title: "End-to-End Digital Upgrade for Real Estate Consultancy",
    pdf: "/pdf/Healthcare_Digital_Access_Case_Study_v2.pdf",
  },
  {
    img: "project-img4.png",
    title: "Enhancing Digital Access for a Growing Healthcare Organization",
    pdf: "/pdf/Smart.pdf",
  },
];

export default function CaseStduy() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPaused = useRef(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 380;
    let scrollPos = 0;

    const interval = setInterval(() => {
      if (isPaused.current) return;

      scrollPos += cardWidth;

      if (scrollPos >= container.scrollWidth / 2) {
        scrollPos = 0;
        container.scrollTo({ left: 0, behavior: "auto" });
      } else {
        container.scrollTo({ left: scrollPos, behavior: "smooth" });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gray-50 pb-0">
      <div className="mx-auto max-w-7xl px-6">

        {/* HEADING */}
        <SectionHeader
        badge=" Client Success Stories & Case Studies"
        title=" See how we help businesses grow and modernize."/>
        <div className="mb-12 text-center">
        </div>

        {/* SCROLL CONTAINER */}
        <motion.div
          ref={scrollRef}
          onMouseEnter={() => (isPaused.current = true)}
          onMouseLeave={() => (isPaused.current = false)}
          className="
            flex gap-6
            overflow-x-hidden
            no-scrollbar
          "
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >

          {/* ORIGINAL + DUPLICATE (INFINITE LOOP) */}
          {[...cards, ...cards].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="min-w-[300px] md:min-w-[360px]"
            >
              <Card className="relative overflow-hidden rounded-xl pt-0 pb-0">
                
                <img
                  src={`/img/home/${item.img}`}
                  className="h-[360px] w-full object-cover"
                  alt={item.title}
                />

                <CardContent className="absolute bottom-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  {/* DOWNLOAD LINK */}
                  <a
                    href={item.pdf}
                    download
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    Download Case Study <ArrowUpRight size={14} />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}

        </motion.div>
      </div>
    </section>
  );
}
