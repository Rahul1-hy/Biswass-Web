"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabaseClient";
import LogoutButton from "@/components/selections/auth/LogoutButton";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data?.user) {
        router.replace("/login");
        return;
      }

      setUser(data.user);
    };

    getUser();
  }, [router]);

  if (!user) return <p className="text-center mt-10">Loading…</p>;

  const meta = user.user_metadata || {};

  return (
    <div className="min-h-screen flex justify-center items-center px-4">
      <div className="p-6 rounded-xl shadow w-full max-w-3xl space-y-6">

        <h2 className="text-2xl font-semibold text-center">
          Welcome, {meta.full_name || "User"} 👋
        </h2>

        {/* Profile top section */}
        <div className="flex flex-col items-center gap-3">

          {meta.avatar ? (
            <img
              src={meta.avatar}
              className="h-20 w-20 rounded-full object-cover"
            />
          ) : (
            <div className="h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center">
              🙂
            </div>
          )}

          <div className="text-center">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {meta.phone || "—"}</p>
          </div>
        </div>

        {/* Dashboard Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

          <DashboardLink href="/dashboard/profile" label="Profile" />
          <DashboardLink href="/dashboard/cart" label="Cart" />
          <DashboardLink href="/dashboard/orders" label="Orders" />
          <DashboardLink href="/dashboard/wishlist" label="Wishlist" />
          <DashboardLink href="/dashboard/login-history" label="Login History" />
          <DashboardLink href="/dashboard/applications" label="Applications" />

        </div>

        <div className="flex justify-center">
          <LogoutButton />
        </div>

      </div>
    </div>
  );
}

function DashboardLink({ href, label }) {
  return (
    <a
      href={href}
      className="p-4 border rounded-xl text-center hover:bg-gray-100 transition"
    >
      {label}
    </a>
  );
}
