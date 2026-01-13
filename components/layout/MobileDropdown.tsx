"use client";

import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { usePathname } from "next/navigation";

interface Item {
  label: string;
  href: string;
}

export default function MobileDropdown({
  title,
  items,
  open,
  onToggle,
  onClose,
}: {
  title: string;
  items: Item[];
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const pathname = usePathname();

  const isActive = items.some(
    (item) =>
      pathname === item.href || pathname.startsWith(item.href + "/")
  );

  return (
    <div className="border-b">
      {/* HEADER */}
      <button
        onClick={onToggle}
        className={`
          w-full flex items-center justify-between py-3
          font-medium text-left
          transition-colors
          ${isActive ? "text-[#0E38B1]" : "text-gray-800"}
        `}
      >
        {title}

        {/* + / - ICON */}
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-300">
          {open ? (
            <Minus
              size={16}
              className="text-[#0E38B1] transition-transform duration-200"
            />
          ) : (
            <Plus
              size={16}
              className="transition-transform duration-200"
            />
          )}
        </span>
      </button>

      {/* DROPDOWN ITEMS */}
      {open && (
        <div className="pl-4 pb-3 space-y-2">
          {items.map((item) => {
            const active =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  block py-2 text-sm transition-colors
                  ${
                    active
                      ? "text-[#0E38B1] font-semibold"
                      : "text-gray-700 hover:text-[#0E38B1]"
                  }
                `}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
