"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin, X, Youtube, Instagram } from "lucide-react";
import { Card } from "@/components/ui/card";

interface LeaderCardProps {
  name: string;
  role: string;
  image: string;
  socials: {
    linkedin?: string;
    X?: string;
    youtube?: string;
    instagram?: string;
  };
}

export default function LeaderCard({
  name,
  role,
  image,
  socials,
}: LeaderCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="group relative text-center"
    >
      {/* CARD */}
      <Card
        className="
          relative overflow-hidden rounded-2xl border-none shadow-lg
          w-[280px] md:w-[300px]
          mx-auto pb-0
        "
      >
        {/* IMAGE WRAPPER */}
        <div className="relative w-full h-[460px] bg-white rounded-xl">
          <Image
            src={image}
            alt={name}
            fill
            sizes="300px"
            className="object-cover"
          />
        </div>

        {/* HOVER SOCIAL CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="
            absolute bottom-4 left-1/2 -translate-x-1/2
            bg-white rounded-xl shadow-lg
            px-4 py-3 flex gap-3
            opacity-0 group-hover:opacity-100
            transition-all duration-300
          "
        >
          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition"
            >
              <Linkedin size={18} />
            </a>
          )}
          {socials.X && (
            <a
              href={socials.X}
              target="_blank"
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition"
            >
              <X size={18} />
            </a>
          )}
          {socials.youtube && (
            <a
              href={socials.youtube}
              target="_blank"
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition"
            >
              <Youtube size={18} />
            </a>
          )}
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition"
            >
              <Instagram size={18} />
            </a>
          )}
        </motion.div>
      </Card>

      {/* NAME & ROLE */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </motion.div>
  );
}
