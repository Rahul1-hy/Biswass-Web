"use client";

import Link from "next/link";
import { Ticket, Phone } from "lucide-react";

export default function SupportContent() {
  return (
    <div className="space-y-2 text-sm">
      <Link
        href="/support"
        className="flex items-center gap-2 text-[#0E38B1] font-medium hover:underline"
      >
        <Ticket size={14} />
        <span className="font-semibold">Raise a Ticket</span>
      </Link>

      <div className="h-px bg-slate-100" />

      <Link
        href="tel:+919953694627"
        className="flex items-center gap-2 text-[#0E38B1] font-medium hover:underline"
      >
        <Phone size={14} />
        <span className="font-semibold">962-590-1270</span>
      </Link>
    </div>
  );
}
