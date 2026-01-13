"use client";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  icon: any;
  href?:string;
  linkTitle?:String;
}

export default function ServiceCard({
  title,
  description,
  icon: Icon,
  href="#",
  linkTitle,
}: Props) {
  const showLink = href && linkTitle;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="h-full group"
    >
      <Card
        className="
          h-full rounded-xl border border-transparent
          bg-white
          transition-all duration-300
          group-hover:border-blue-600
          group-hover:bg-blue-50
          group-hover:shadow-xl
        "
      >
        <CardContent className="p-5 sm:p-6 flex flex-col h-full">
          
          {/* TOP ROW */}
          <div className="flex items-center gap-3 sm:gap-4 mb-4">
            
            {/* ICON */}
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="
                flex h-11 w-11 sm:h-12 sm:w-12
                shrink-0 items-center justify-center
                rounded-full bg-blue-100 text-blue-600
                group-hover:shadow-[0_0_18px_rgba(37,99,235,0.5)]
              "
            >
              <Icon size={20} className="sm:hidden" />
              <Icon size={22} className="hidden sm:block" />
            </motion.div>

            {/* TITLE */}
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 line-clamp-2">
              {title}
            </h3>

            {/* ARROW */}
           
            <span
                className="
                ml-auto hidden sm:flex
                h-8 w-8 sm:h-9 sm:w-9
                shrink-0 items-center justify-center
                rounded-full bg-white text-blue-600
                transition-all duration-300
                opacity-0 group-hover:opacity-100
                group-hover:rotate-45
              "
            >
              <ArrowUpRight size={16} className="sm:hidden" />
              <ArrowUpRight size={18} className="hidden sm:block" />
            </span>
            
          </div>

          {/* DESCRIPTION */}
          <p className="mt-auto text-sm leading-relaxed text-gray-600">
            {description}
          </p>
           {showLink && (
            <Link
              href={href}
              className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
            >
              {linkTitle}
              <ArrowUpRight size={14} />
            </Link>
          )}

        </CardContent>
      </Card>
    </motion.div>
  );
}
