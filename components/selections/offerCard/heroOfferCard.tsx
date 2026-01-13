import Link from "next/link";
import { Cloud, ArrowRight, Sparkles } from "lucide-react";

export default function OfferCards() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-24">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 flex justify-center">
        <div className="h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* HEADER */}
      <div className="mx-auto max-w-4xl px-6 text-center mb-16">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
          
          Curated Business Solutions
        </p>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          BISWASS Products & Digital Offerings
        </h2>

        <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
          Professionally designed IT products and digital solutions that support
          organizations at every stage — from early growth to enterprise-scale
          operations.
        </p>
      </div>

      {/* SINGLE ENTERPRISE CARD */}
      <div className="mx-auto max-w-5xl px-6">
        <Link href="/products-deals">
          <div className="group relative overflow-hidden rounded-3xl border border-primary/20 bg-white p-10 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            {/* TOP BADGE */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-1 text-xs font-semibold text-blue-700">
              🚀 New Launch • Special Access
            </div>

            {/* ICON */}
            <div className="mb-6 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
                <Cloud className="h-12 w-12 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>

            {/* CONTENT */}
            <h3 className="text-center text-2xl font-bold text-gray-900">
              BISWASS Products & Business Solutions
            </h3>

            <p className="mt-4 text-center text-gray-600 max-w-xl mx-auto">
              Explore ready-to-deploy IT products, digital systems, billing tools,
              and scalable technology solutions built to meet the needs of
              growing companies, established organizations, and enterprise teams.
            </p>

            {/* CTA */}
            <div className="mt-8 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-primary/90">
                Explore Products & Deals
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>

            {/* TRUST LINE */}
            <div className="mt-6 text-center text-xs text-muted-foreground">
              Scalable solutions • Enterprise-ready architecture • Professional support
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
