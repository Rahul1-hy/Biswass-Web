"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import clsx from "clsx";

interface Pillar {
  title?: string;
  description?: string;
  icon?: LucideIcon;

  /** Optional icon styling */
  iconColor?: string;
  iconBg?: string;
  iconFill?: boolean;
}

interface PillarsSectionProps {
  heading?: string;
  subtitle?: string;
  pillars?: Pillar[];
}

export default function PillarsSection({
  heading,
  subtitle,
  pillars,
}: PillarsSectionProps) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* HEADER */}
        {(heading || subtitle) && (
          <div className="mb-14 text-center">
            {heading && (
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E38B1]">
                {heading}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-sm sm:text-base text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* GRID */}
        {pillars && pillars.length > 0 && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.15 } },
            }}
            className="mx-auto grid max-w-6xl [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))] gap-8 items-stretch justify-center"
          >
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const hasIcon = Boolean(Icon);

              return (
                <motion.div
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <Card className="group h-full flex flex-col transition hover:shadow-md">
                    <CardContent
                      className={clsx(
                        "p-6 flex flex-1 flex-col text-center",
                        hasIcon ? "justify-start" : "justify-center"
                      )}
                    >
                      {/* ICON (OPTIONAL) */}
                      {hasIcon && (
                        <motion.div
                          whileHover={{ scale: 1.15, rotate: 6 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor:
                              pillar.iconBg ?? "rgba(14,56,177,0.1)",
                          }}
                        >
                          <Icon
                            className="h-6 w-6"
                            strokeWidth={1.8}
                            fill={pillar.iconFill ? "currentColor" : "none"}
                            style={{
                              color: pillar.iconColor ?? "#0E38B1",
                            }}
                          />
                        </motion.div>
                      )}

                      {/* TITLE */}
                      {pillar.title && (
                        <h3
                          className={clsx(
                            "text-base font-semibold text-[#0E38B1]",
                            hasIcon ? "mb-3" : "mb-2"
                          )}
                        >
                          {pillar.title}
                        </h3>
                      )}

                      {/* DESCRIPTION */}
                      {pillar.description && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {pillar.description}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
