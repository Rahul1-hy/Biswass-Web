"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function NavDropdown({
  title,
  href,
  items,
}: {
  title: string;
  href: string;
  items: { label: string; href: string }[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hoverRef = useRef<NodeJS.Timeout | null>(null);

  const scheduleClose = () => {
    hoverRef.current = setTimeout(() => setOpen(false), 120);
  };

  const cancelClose = () => {
    if (hoverRef.current) clearTimeout(hoverRef.current);
  };

  const isActive =
    pathname === href ||
    items.some(
      (item) => pathname === item.href || pathname.startsWith(item.href + "/")
    );

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <div
          onMouseEnter={() => window.innerWidth >= 1024 && setOpen(true)}
          onMouseLeave={() => window.innerWidth >= 1024 && scheduleClose()}
          className="group flex items-center gap-1 cursor-pointer"
        >
          <Link
            href={href}
            className={`relative font-medium transition-colors ${
              isActive
                ? "text-[#0E38B1]"
                : "text-gray-800 group-hover:text-[#0E38B1]"
            }`}
          >
            {title}

            <span className="absolute left-0 -bottom-1 h-[3px] w-full origin-left bg-gradient-to-r from-[#0E38B1] via-[#3B82F6] to-[#0E38B1] scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
          </Link>

          <ChevronDown
            size={16}
            className={`transition ${open ? "rotate-180 text-[#0E38B1]" : ""}`}
          />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        sideOffset={12}
        className="w-56 rounded-xl border bg-white shadow-xl"
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      >
        {items.map((item) => (
          <DropdownMenuItem key={item.href} asChild>
            <Link
              href={item.href}
              className={`px-4 py-2.5 text-sm ${
                pathname.startsWith(item.href)
                  ? "text-[#0E38B1] font-semibold"
                  : "text-gray-800 hover:text-[#0E38B1]"
              }`}
            >
              {item.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
