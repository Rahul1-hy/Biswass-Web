"use client";

import { useState } from "react";
import useCookieConsent from "@/components/selections/common/CookieConsent";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Link from "next/link";

export default function CookieBanner() {
  const { consent, giveConsent } = useCookieConsent();
  const [closed, setClosed] = useState(false);

  if (consent || closed) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-[9999] w-[90%] max-w-md -translate-x-1/2">
      <div className="relative rounded-2xl border bg-white p-5 shadow-xl">

        {/* Close */}
        <button
          onClick={() => setClosed(true)}
          className="absolute right-4 top-4 text-primary hover:opacity-70"
        >
          <X size={20} />
        </button>

        <h3 className="text-lg font-semibold text-primary">
          We Value Your Privacy
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-gray-700">
          We use cookies to personalize your visit, improve site performance,
          and remember your preferences for a better, tailored experience. Read
          our{" "}
          <Link
            href="/privacy-policy"
            target="_blank"
            className="font-semibold text-primary underline"
          >
            Privacy Policy
          </Link>
          .
        </p>

        <div className="mt-5 flex gap-3">
          <Button
            className="flex-1 bg-primary hover:bg-primary/90"
            onClick={() => giveConsent("accepted")}
          >
            Accept
          </Button>

          <Button
            variant="outline"
            className="flex-1 border-primary text-primary hover:bg-primary hover:text-white"
            onClick={() => giveConsent("rejected")}
          >
            Reject
          </Button>
        </div>
      </div>
    </div>
  );
}
