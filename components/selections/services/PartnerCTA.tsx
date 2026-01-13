"use client";

import React from "react";
import Link from "next/link";

const PartnerCTA: React.FC = () => {
  return (
    <section className="bg-primary py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
              Partner With BISWASS IT Services <br />
              Private Limited For Seamless <br />
              Digital Success
            </h2>

            <p className="text-white/90 leading-relaxed max-w-xl">
              Join us as a strategic IT partner and grow together with BISWASS
              IT Services Private Limited. Connect today to explore AI-driven
              collaboration opportunities, strengthen your service
              capabilities, and deliver smarter, more reliable digital
              solutions through a trusted and future-ready partnership.
            </p>
          </div>

          {/* RIGHT BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">

            {/* PRIMARY BUTTON */}
            <Link
              href="/partner"
              className="
              group inline-flex items-center justify-center gap-2
                rounded-xl border border-white px-6 py-3
                text-white font-semibold
                transition-all duration-300 ease-out
                hover:bg-white hover:text-primary
              "
            >
              Partner With BISWASS
              <span className="transition-transform group-hover:translate-x-1 group-hover:rotate-45">
                →
              </span>
            </Link>

            {/* SECONDARY BUTTON */}
            <Link
              href="/contact"
              className="
                group inline-flex items-center justify-center gap-2
                rounded-xl border border-white px-6 py-3
                text-white font-semibold
                transition-all duration-300 ease-out
                hover:bg-white hover:text-primary
              "
            >
              Connect With Us
              <span className="transition-transform group-hover:translate-x-1 group-hover:rotate-45">
                →
              </span>
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerCTA;
