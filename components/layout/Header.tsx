"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart, Heart } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import { usePathname } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import NavDropdown from "../selections/header/NavDropdown";
import GetSupportButton from "../selections/header/GetSupportButton";
import SupportContent from "../selections/header/SupportContent";
import MobileMenu from "../selections/header/MobileMenu";

import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

import { useShopStore } from "@/store/useShopStore";

/* ---------- MENU DATA ---------- */

const WHAT_WE_DO = [
  { label: "Our Services", href: "/services" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Products & Platforms", href: "/products-platfroms" },
  { label: "Research & Innovation", href: "/research-innovation" },
];

const WHO_WE_ARE = [
  { label: "About Us", href: "/about" },
  { label: "Our Story", href: "/our-story" },
  { label: "Leadership", href: "/leadership" },
  { label: "Certification", href: "/certification" },
];

const CAREERS = [
  { label: "Life At BISWASS", href: "/life-at-biswass" },
  { label: "How We Hire", href: "/how-we-hire" },
  { label: "Find A Job", href: "/find-job" },
  { label: "Candidate Feedback", href: "/candidate-feedback" },
];

const INSIGHTS = [
  { label: "Sustainability", href: "/sustainability" },
  { label: "News & Updates", href: "/news" },
  { label: "Brand Guideline", href: "/brand-guideline" },
];

export default function Header() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [mongoUser, setMongoUser] = useState<any>(null);
  const [openWhat, setOpenWhat] = useState(false);
  const [openWho, setOpenWho] = useState(false);
  const [openInsights, setOpenInsights] = useState(false);
  const [openCareers, setOpenCareers] = useState(false);

  const cart = useShopStore((s) => s.cart);
  const wishlist = useShopStore((s) => s.wishlist);

  /* ---------- LOAD SUPABASE SESSION ---------- */
  useEffect(() => {
    const loadSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUserId(data.session?.user.id || null);
    };

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserId(session?.user.id || null);
      if (!session) setMongoUser(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  /* ---------- LOAD MONGODB USER ---------- */
  useEffect(() => {
    if (!userId) return;

    const loadMongoUser = async () => {
      const res = await fetch("/api/user/me", {
        headers: { "x-user-id": userId },
      });

      if (res.ok) {
        const data = await res.json();
        setMongoUser(data);
      }
    };

    loadMongoUser();
  }, [userId]);

  /* ---------- LOGOUT ---------- */
  const logout = async () => {
    await supabase.auth.signOut();
    setMongoUser(null);
    setUserId(null);
  };

  const firstName = mongoUser?.firstName || "User";
  const avatar = mongoUser?.avatar || "";

  /* ---------- UI ---------- */
  return (
    <header className="fixed top-0 w-full z-50 bg-white shadow-sm">
      <div className="border-b">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-20 flex justify-between items-center">
          {/* LOGO */}
          <Link href="/">
            <Image
              src="/biswass-logo.svg"
              alt="BISWASS"
              width={150}
              height={90}
              className="w-[150px] h-auto"
              priority
            />
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex gap-8 text-sm">
            <NavDropdown title="What we do" href="/what-we-do" items={WHAT_WE_DO} />
            <NavDropdown title="Who we are" href="/who-we-are" items={WHO_WE_ARE} />
            <NavDropdown title="Insights" href="/insights" items={INSIGHTS} />
            <NavDropdown title="Careers" href="/careers" items={CAREERS} />

            <Link
              href="/investors"
              className={`font-medium ${
                pathname === "/investors"
                  ? "text-[#0E38B1]"
                  : "text-gray-800 hover:text-[#0E38B1]"
              }`}
            >
              Investors
            </Link>

            <Link
              href="/contact"
              className={`font-medium ${
                pathname === "/contact"
                  ? "text-[#0E38B1]"
                  : "text-gray-700 hover:text-[#0E38B1]"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex gap-3 items-center">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="px-4 min-h-[44px] rounded-md border border-[#0E38B1] text-[#0E38B1] hover:bg-[#0E38B1] hover:text-white transition">
                    <GetSupportButton />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="bg-white border shadow-md p-3">
                  <SupportContent />
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            {/* NOT LOGGED IN */}
            {!mongoUser && (
              <Link href="/login">
                <button className="px-6 min-h-[44px] border border-[#0E38B1] rounded-md text-[#0E38B1] hover:bg-[#0E38B1] hover:text-white transition font-medium">
                  Login
                </button>
              </Link>
            )}

            {/* LOGGED IN */}
            {mongoUser && (
              <>
                <p className="text-sm font-medium">Hi, {firstName}</p>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    {avatar ? (
                      <img
                        src={avatar}
                        alt="avatar"
                        className="h-9 w-9 rounded-full border object-cover cursor-pointer"
                        onError={(e) =>
                          (e.currentTarget.src = "/default-avatar.png")
                        }
                      />
                    ) : (
                      <div className="h-9 w-9 rounded-full border bg-blue-600 text-white flex items-center justify-center font-semibold cursor-pointer">
                        {firstName.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem asChild>
                      <Link href="/auth/profile">Account Settings</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/auth/order">Order History</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/auth/my-ticket">My Tickets</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logout}>
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Link href="/cart" className="relative">
                  <ShoppingCart className="w-6 h-6" />
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-white text-xs px-1.5 py-0.5 rounded-full">
                      {cart.length}
                    </span>
                  )}
                </Link>

                <Link href="/wishlist" className="relative">
                  <Heart className="w-6 h-6" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-white text-xs px-1.5 py-0.5 rounded-full">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </>
            )}
          </div>

          {/* MOBILE BUTTON */}
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <MobileMenu
            WHAT_WE_DO={WHAT_WE_DO}
            WHO_WE_ARE={WHO_WE_ARE}
            INSIGHTS={INSIGHTS}
            CAREERS={CAREERS}
            states={{
              openWhat,
              openWho,
              openInsights,
              openCareers,
              setOpenWhat,
              setOpenWho,
              setOpenInsights,
              setOpenCareers,
              setMobileOpen,
            }}
          />
        )}
      </div>
    </header>
  );
}
