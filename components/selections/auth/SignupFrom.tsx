"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { Check, X, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

export default function SignupForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  // Show / hide password
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Email validation
  const isEmailValid = useMemo(
    () => /\S+@\S+\.\S+/.test(form.email),
    [form.email]
  );

  // Phone validation
  const isPhoneValid = useMemo(() => form.phone.length >= 10, [form.phone]);

  // PASSWORD length rule (required)
  const isPasswordLengthValid =
    form.password.length >= 8 && form.password.length <= 20;

  // Password strength
  const passwordStrength = useMemo(() => {
    const p = form.password;

    let score = 0;
    if (p.length >= 8) score++;      // minimum length
    if (p.length >= 12) score++;     // longer bonus
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;

    return score;
  }, [form.password]);

  const strengthText =
    ["Poor", "Weak", "Good", "Strong", "Excellent"][passwordStrength] || "";

  const strengthColor =
    ["bg-red-500", "bg-orange-500", "bg-yellow-400", "bg-green-500", "bg-emerald-600"][passwordStrength];

  const passwordsMatch =
    form.password === form.confirm && form.confirm !== "";

  const handleSubmit = async () => {
  if (
    !form.name ||
    !isEmailValid ||
    !isPhoneValid ||
    !passwordsMatch ||
    !isPasswordLengthValid
  ) {
    toast.error("Please fix validation errors");
    return;
  }

  try {
    setLoading(true);

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    // already registered
    if (res.status === 409) {
      toast.warning("Email already registered. Redirecting to login…");
      router.push("/login");
      return;
    }

    if (!res.ok) {
      toast.error(data.error || "Signup failed");
      return;
    }

    toast.success("Account created successfully ✨");
    router.push("/login");
  } catch (err) {
    toast.error("Something went wrong");
  } finally {
    setLoading(false);
  }
};


  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-2">
        <div className="w-full flex justify-center">
          <img src="/favicon.ico" className="h-14 w-auto" />
        </div>
        <CardTitle className="text-center text-2xl text-blue-700">
          Create Account
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* NAME */}
        <div className="space-y-1 relative">
          <Label>Full Name</Label>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          {form.name && (
            <span className="absolute right-2 top-9 text-green-600">
              <Check size={18} />
            </span>
          )}
        </div>

        {/* EMAIL */}
        <div className="space-y-1 relative">
          <Label>Email</Label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          {isEmailValid ? (
            <span className="absolute right-2 top-9 text-green-600">
              <Check size={18} />
            </span>
          ) : form.email ? (
            <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
              <X size={14} /> Invalid email format
            </p>
          ) : null}
        </div>

        {/* PHONE */}
        <div className="space-y-1">
          <Label>Phone</Label>

          <PhoneInput
            country="in"
            value={form.phone}
            onChange={(phone) => setForm({ ...form, phone })}
            inputClass="!w-full !h-10 !text-black"
            containerClass="w-full"
          />

          {!isPhoneValid && form.phone && (
            <p className="text-sm text-red-600 flex items-center gap-1">
              <X size={14} /> Enter valid phone number
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="space-y-1">
          <Label>Password</Label>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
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

          {/* min/max rule */}
          {form.password && !isPasswordLengthValid && (
            <p className="text-sm text-red-600 mt-1">
              Password must be 8–20 characters long
            </p>
          )}

          {/* strength meter */}
          {form.password && (
            <>
              <div className="w-full h-2 bg-gray-200 rounded">
                <div
                  className={`h-2 rounded ${strengthColor}`}
                  style={{ width: `${(passwordStrength / 4) * 100}%` }}
                ></div>
              </div>

              <p className="text-xs">
                Strength: <span className="font-semibold">{strengthText}</span>
              </p>
            </>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="space-y-1 relative">
          <Label>Confirm Password</Label>

          <div className="relative">
            <Input
              type={showConfirm ? "text" : "password"}
              value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              className="pr-10"
            />

            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600"
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {passwordsMatch ? (
            <span className="absolute right-2 top-9 text-green-600">
              <Check size={18} />
            </span>
          ) : form.confirm ? (
            <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
              <X size={14} /> Passwords do not match
            </p>
          ) : null}
        </div>

        <Button
          disabled={loading}
          onClick={handleSubmit}
          className="w-full bg-blue-700 hover:bg-blue-800"
        >
          {loading ? "Creating account..." : "Sign Up"}
        </Button>

        <Link href="/login" className="text-sm text-blue-700 underline">
          Already registered? Login
        </Link>
      </CardContent>
    </Card>
  );
}
