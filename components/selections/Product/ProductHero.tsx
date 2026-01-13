import { cn } from "@/lib/utils"

export default function ProductsPlatformsHero() {
  return (
    <section
      className={cn(
        "relative w-full",
        "bg-gradient-to-b from-[#1239c6] to-[#0b2fa3]"
      )}
    >
      <div className="container mx-auto px-6 py-24 text-center">
        
        {/* Title */}
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
          Products & Platforms
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-3xl mx-auto text-base md:text-lg lg:text-xl text-white/90 leading-relaxed">
          Intelligent products and powerful platforms designed to help
          businesses scale with speed, security and innovation.
        </p>

      </div>
    </section>
  )
}
