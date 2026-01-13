"use client";

import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out");
    router.push("/login");
  };

  return (
    <Button onClick={logout} className="bg-red-600 hover:bg-red-700">
      Logout
    </Button>
  );
}
