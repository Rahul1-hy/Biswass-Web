"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTASection({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CTASectionProps) {
  const hasPrimary = primaryLabel && primaryHref
  const hasSecondary = secondaryLabel && secondaryHref

  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-3xl sm:text-4xl font-extrabold text-[#0E38B1]"
        >
          {title}
        </motion.h2>

        {/* DESCRIPTION */}
        {description && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-5 text-base sm:text-lg text-muted-foreground"
          >
            {description}
          </motion.p>
        )}

        {/* CTA BUTTONS */}
        {(hasPrimary || hasSecondary) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
          >
            {/* PRIMARY CTA (OPTIONAL) */}
            {hasPrimary && (
              <Button
                asChild
                size="lg"
                className="bg-[#0E38B1] hover:bg-[#0E38B1]/90 px-8"
              >
                <Link href={primaryHref!} className="flex items-center gap-2">
                  {primaryLabel}
                  <ArrowRight size={18} />
                </Link>
              </Button>
            )}

            {/* SECONDARY CTA (OPTIONAL) */}
            {hasSecondary && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#0E38B1] text-[#0E38B1] px-8
                           hover:bg-[#0E38B1] hover:text-white"
              >
                <Link href={secondaryHref!}>
                  {secondaryLabel}
                </Link>
              </Button>
            )}
          </motion.div>
        )}
      </div>
    </section>
  )
}

{/* <CTASection
  title="Join Us in Making a Difference"
  description="Partners, clients, and professionals welcome."
  primaryLabel="Contact Us"
  primaryHref="/contact"
  secondaryLabel="Careers"
  secondaryHref="/careers"
/> */}
