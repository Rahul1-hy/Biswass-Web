"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");

  const reset = async () => {
    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Password reset successfully 🎉");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="p-6 w-full max-w-md space-y-4 shadow rounded-xl">
      <div className="w-full flex justify-center">
          <img src="/favicon.ico" alt="Logo" className="h-14 w-auto" />
        </div>
        <h2 className="text-center text-2xl font-semibold">
          Reset password
        </h2>

        <Input
          placeholder="New password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button className="w-full" onClick={reset}>
          Update password
        </Button>

      </div>
    </div>
  );
}
