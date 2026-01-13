"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";

import { Eye, EyeOff, User, Check } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // validation rules
  const isEmailValid = /\S+@\S+\.\S+/.test(form.email);
  const isPasswordValid =
    form.password.length >= 8 && form.password.length <= 20;

  const isFormValid = isEmailValid && isPasswordValid;

  const handleLogin = async () => {
    if (!isFormValid) return;

    try {
      setLoading(true);

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Login failed");
        return;
      }

      toast.success("Login successful 🔐");
      router.push("/dashboard");
    } catch (e) {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-2">
        <div className="w-full flex justify-center">
          <img src="/favicon.ico" alt="Logo" className="h-14 w-auto" />
        </div>

        <CardTitle className="text-center text-2xl text-blue-700">
          Login
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* EMAIL */}
        <div className="space-y-1">
          <Label>Email</Label>

          <div className="relative">
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="pr-8"
            />

            {isEmailValid && (
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-green-600">
                <Check size={18} />
              </span>
            )}
          </div>
        </div>

        {/* PASSWORD */}
        <div className="space-y-1">
          <Label>Password</Label>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="pr-10"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {!isPasswordValid && form.password && (
            <p className="text-sm text-red-600">
              Password must be 8–20 characters long
            </p>
          )}
        </div>

        {/* LOGIN BUTTON */}
        <Button
          disabled={!isFormValid || loading}
          onClick={handleLogin}
          className="w-full bg-blue-700 hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed flex gap-2 justify-center"
        >
          <User size={18} />
          {loading ? "Logging in..." : "Login"}
        </Button>

        <div className="flex justify-between text-sm pt-2">
          <Link href="/signup" className="text-blue-700 hover:underline">
            Don’t have an account? Sign up
          </Link>

          {/* <Link href="#" className="text-blue-700 hover:underline">
            Forgot password?
          </Link> */}
        </div>
      </CardContent>
    </Card>
  );
}
