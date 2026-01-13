"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WelcomeBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const closed = sessionStorage.getItem("welcome_banner_closed");
    if (!closed) {
      setShow(true);
    }
  }, []);

  const closeBanner = () => {
    sessionStorage.setItem("welcome_banner_closed", "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center bg-black/60 px-2 sm:px-4">
      <div
        className="
          relative w-full max-w-4xl
          overflow-hidden rounded-2xl bg-white shadow-2xl
          mt-4 sm:mt-2 md:mt-0
          translate-y-0 md:-translate-y-10
        "
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={closeBanner}
          aria-label="Close"
          className="
            absolute right-3 top-3 z-20
            flex h-8 w-8 items-center justify-center
            rounded-full bg-white text-gray-700
            shadow-md ring-1 ring-black/10
            transition hover:bg-gray-100 hover:text-black
          "
        >
          <X className="h-4 w-4" />
        </button>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* IMAGE */}
          <div className="relative h-36 sm:h-44 md:h-auto w-full">
            <Image
              src="/img/banner/consulting.png"
              alt="IT Consultation"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* CONTENT */}
          <div className="p-5 sm:p-7 md:p-10">
            <p className="text-xs sm:text-sm font-semibold uppercase text-primary">
              Welcome to BISWASS IT Services
            </p>

            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight text-gray-900">
              Get Free Expert <br /> IT Consultation 🚀
            </h2>

            <p className="mt-3 text-sm sm:text-base text-gray-600">
              Planning a website, app, cloud, AI, or IT infrastructure?
              Our experts help you choose the right technology
              for your business growth.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="w-full sm:w-auto">
                <Link href="/consultation" onClick={closeBanner}>
                  Book Free Consultation
                </Link>
              </Button>

              <Button
                variant="outline"
                className="w-full sm:w-auto"
                onClick={closeBanner}
              >
                Maybe Later
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
