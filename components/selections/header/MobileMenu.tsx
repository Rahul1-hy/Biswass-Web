"use client";

import Link from "next/link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import MobileDropdown from "@/components/layout/MobileDropdown";
import GetSupportButton from "./GetSupportButton";
import SupportContent from "./SupportContent";
import { ShoppingCart, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useShopStore } from "@/store/useShopStore";
import { usePathname } from "next/navigation";

type MenuItem = { label: string; href: string };

interface MobileMenuProps {
  WHAT_WE_DO: MenuItem[];
  WHO_WE_ARE: MenuItem[];
  INSIGHTS: MenuItem[];
  CAREERS: MenuItem[];
  states: {
    openWhat: boolean;
    openWho: boolean;
    openInsights: boolean;
    openCareers: boolean;
    setOpenWhat: (v: boolean) => void;
    setOpenWho: (v: boolean) => void;
    setOpenInsights: (v: boolean) => void;
    setOpenCareers: (v: boolean) => void;
    setMobileOpen: (v: boolean) => void;
  };
}

export default function MobileMenu({
  WHAT_WE_DO,
  WHO_WE_ARE,
  INSIGHTS,
  CAREERS,
  states,
}: MobileMenuProps) {
  const pathname = usePathname();

  const {
    openWhat,
    openWho,
    openInsights,
    openCareers,
    setOpenWhat,
    setOpenWho,
    setOpenInsights,
    setOpenCareers,
    setMobileOpen,
  } = states;

  const handleClose = () => setMobileOpen(false);

  /* ---------- AUTH STATE ---------- */
  const [userId, setUserId] = useState<string | null>(null);
  const [mongoUser, setMongoUser] = useState<any>(null);

  /* ---------- CART / WISHLIST ---------- */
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
    handleClose();
  };

  const firstName = mongoUser?.firstName || "User";
  const avatar = mongoUser?.avatar || "";

  return (
    <div className="lg:hidden px-4 py-4 bg-white space-y-2">
      {/* DROPDOWNS */}
      <MobileDropdown
        title="What we do"
        items={WHAT_WE_DO}
        open={openWhat}
        onToggle={() => setOpenWhat(!openWhat)}
        onClose={handleClose}
      />

      <MobileDropdown
        title="Who we are"
        items={WHO_WE_ARE}
        open={openWho}
        onToggle={() => setOpenWho(!openWho)}
        onClose={handleClose}
      />

      <MobileDropdown
        title="Insights"
        items={INSIGHTS}
        open={openInsights}
        onToggle={() => setOpenInsights(!openInsights)}
        onClose={handleClose}
      />

      <MobileDropdown
        title="Careers"
        items={CAREERS}
        open={openCareers}
        onToggle={() => setOpenCareers(!openCareers)}
        onClose={handleClose}
      />

      {/* STATIC LINKS */}
      <Link
        href="/investors"
        onClick={handleClose}
        className={`block py-3 font-semibold ${
          pathname === "/investors"
            ? "text-[#0E38B1]"
            : "text-gray-800 hover:text-[#0E38B1]"
        }`}
      >
        Investors
      </Link>

      <Link
        href="/contact"
        onClick={handleClose}
        className={`block py-3 font-semibold ${
          pathname === "/contact"
            ? "text-[#0E38B1]"
            : "text-gray-800 hover:text-[#0E38B1]"
        }`}
      >
        Contact Us
      </Link>

      {/* SUPPORT + AUTH */}
      <div className="border-t pt-4 space-y-3">
        <Popover>
          <PopoverTrigger asChild>
            <button className="w-full min-h-[48px] px-4 border rounded-md">
              <GetSupportButton />
            </button>
          </PopoverTrigger>
          <PopoverContent className="bg-white border shadow-md p-3 w-72">
            <SupportContent />
          </PopoverContent>
        </Popover>

        {/* NOT LOGGED IN */}
        {!mongoUser && (
          <Link href="/login" onClick={handleClose}>
            <button className="w-full min-h-[48px] px-4 border rounded-md font-medium text-[#0E38B1] hover:bg-[#0E38B1] hover:text-white transition">
              Login
            </button>
          </Link>
        )}

        {/* LOGGED IN */}
        {mongoUser && (
          <div className="w-full border rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              {avatar ? (
                <img
                  src={avatar}
                  className="h-10 w-10 rounded-full border object-cover"
                  onError={(e) =>
                    (e.currentTarget.src = "/default-avatar.png")
                  }
                />
              ) : (
                <div className="h-10 w-10 rounded-full border bg-blue-600 text-white flex items-center justify-center font-semibold">
                  {firstName.charAt(0).toUpperCase()}
                </div>
              )}

              <p className="font-semibold">Hi, {firstName}</p>
            </div>

            <Link
              href="/auth/profile"
              onClick={handleClose}
              className="block w-full"
            >
              Account Settings
            </Link>

            <Link
              href="/auth/order"
              onClick={handleClose}
              className="block w-full"
            >
              Order History
            </Link>

            <Link
              href="/auth/my-ticket"
              onClick={handleClose}
              className="block w-full"
            >
              My Tickets
            </Link>

            <button
              onClick={logout}
              className="block w-full text-left text-red-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* CART / WISHLIST */}
      {mongoUser && (
        <div className="grid grid-cols-2 gap-2 pt-2">
          <Link
            href="/cart"
            onClick={handleClose}
            className="relative flex items-center justify-center w-full min-h-[48px] px-4 border rounded-md"
          >
            <ShoppingCart className="w-6 h-6" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </Link>

          <Link
            href="/wishlist"
            onClick={handleClose}
            className="relative flex items-center justify-center w-full min-h-[48px] px-4 border rounded-md"
          >
            <Heart className="w-6 h-6" />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs px-2 py-0.5 rounded-full">
                {wishlist.length}
              </span>
            )}
          </Link>
        </div>
      )}
    </div>
  );
}
