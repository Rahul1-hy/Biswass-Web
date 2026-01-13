import Link from "next/link"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  href?: string
  align?: "left" | "center"
}

export default function ThankuHeader({
  title,
  subtitle,
  href,
  align = "center",
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-left items-start"

  return (
    <div className={`flex flex-col gap-2 mb-10 ${alignment}`}>
      {/* TITLE */}
      {href ? (
        <Link
          href={href}
          className="text-3xl sm:text-4xl font-extrabold text-[#b10e0e]
                     hover:underline underline-offset-4 transition"
        >
          {title}
        </Link>
      ) : (
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E38B1]">
          {title}
        </h2>
      )}

      {/* SUBTITLE */}
      {subtitle && (
        <p className="max-w-2xl text-muted-foreground text-base sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}
