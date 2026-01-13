"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "../common/SectionHeader";

export default function AboutStorySection() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
 
          {/* LEFT – IMAGE COLLAGE */}
          <div className="relative">

            {/* Small image */}
            {/* <div className="absolute -left-6 top-6 z-10 w-32 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/img/home/about-small.png"
                alt="Team discussion"
                width={160}
                height={200}
                className="object-cover"
              />
            </div> */}

            {/* Main image */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/img/home/about-mainnn.png"
                alt="Business team working"
                width={520}
                height={420}
                className="object-cover w-full"
                priority
              />
            </div>

            {/* Floating support card */}
            <div className="absolute bottom-6 -left-4 bg-primary text-white rounded-xl p-5 shadow-xl w-56">
              <div className="flex items-start gap-3">
                <Image
                  src="/img/logo/logo.svg"
                  alt="Support"
                  width={28}
                  height={28}
                  className="brightness-0 invert"
                />
                <div>
                  <p className="font-semibold">24/7 Support</p>
                  <p className="text-xs opacity-90 mt-1">
                    AI Powered IT & Digital Solutions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT – CONTENT */}
          <div>
            <SectionHeader
              badge="About Our Company"
              title={
                <>
                  Discover Our Story — <br />
                  Empowering Businesses Through{" "}
                  <span className="text-primary">AI-Driven Innovation</span>
                </>
              }
              subtitle="Biswass IT Services is a next-generation IT company delivering AI-powered, customised technology solutions that help businesses grow smarter in the digital age."
              center={false}
            />

            {/* BULLETS */}
            <ul className="mt-6 space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                Modernise your IT systems with AI-powered tech.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                Showcase clear business value and unique strengths.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                Use engaging visuals to build trust and connect with users.
              </li>
            </ul>

            {/* CTA */}
            <div className="mt-8">
              <Button asChild className="gap-2">
                <Link href="/about">
                  About Us →
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
