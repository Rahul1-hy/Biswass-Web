"use client";

import { Phone } from "lucide-react";

export default function GetSupportButton() {
  return (
    <div className="group relative flex items-center gap-2">
      <span className="absolute inline-flex h-9 w-9 rounded-full bg-[#0E38B1]/30 animate-ping" />
      <span className="absolute inline-flex h-7 w-7 rounded-full bg-[#0E38B1]/40 animate-pulse" />

      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#0E38B1] text-white group-hover:bg-white group-hover:text-[#0E38B1] transition">
        <Phone size={14} />
      </span>

      <span className="font-medium">Get Support</span>
    </div>
  );
}
