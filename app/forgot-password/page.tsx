"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const sendResetOtp = async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Reset link sent 📩");
    router.push("/reset-password");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="p-6 w-full max-w-md space-y-4 shadow rounded-xl">
        <div className="w-full flex justify-center">
          <img src="/favicon.ico" alt="Logo" className="h-14 w-auto" />
        </div>

        <h2 className="text-center text-2xl font-semibold">
          Forgot password
        </h2>

        <Input
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button className="w-full" onClick={sendResetOtp}>
          Send reset link
        </Button>
        <Link href="/login" className="text-sm underline text-blue-600 text-center block">
  Remembered password? Login 
</Link>


      </div>
    </div>
  );
}
