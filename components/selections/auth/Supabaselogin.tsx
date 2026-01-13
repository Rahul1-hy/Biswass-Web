"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    toast.success("Logged in 🎉");
    router.push("/");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="p-6 w-full max-w-md space-y-4 shadow rounded-xl">
         <div className="w-full flex justify-center">
          <img src="/favicon.ico" alt="Logo" className="h-14 w-auto" />
        </div>

        <h2 className="text-center text-2xl font-semibold">
          Login
        </h2>

        <Input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button className="w-full" onClick={login} disabled={loading}>
          {loading ? "Logging in…" : "Login"}
        </Button>
        <div className="flex gap-23">
    <Link 
            href="/signup" 
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
          >
            Don't have an account? Sign up
          </Link>
        <Link href="/forgot-password" className="text-sm underline text-blue-600">
          Forgot password?
        </Link>
</div>
      </div>
    </div>
  );
}

