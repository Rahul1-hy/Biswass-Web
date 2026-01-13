"use client";

import { useState, useMemo } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { toast } from "sonner";
import { Check, X, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  /* ---------------- VALIDATIONS ---------------- */

  const fullName = useMemo(() => {
    return [form.firstName, form.middleName, form.lastName]
      .filter(Boolean)
      .join(" ");
  }, [form]);

  const isNameValid = form.firstName.trim() && form.lastName.trim();

  const isEmailValid = useMemo(
    () => /\S+@\S+\.\S+/.test(form.email),
    [form.email]
  );

  const isPhoneValid = useMemo(
    () => form.phone.length >= 10,
    [form.phone]
  );

  const isPasswordLengthValid =
    form.password.length >= 8 && form.password.length <= 20;

  const passwordsMatch =
    form.password === form.confirm && form.confirm !== "";

  /* ---------------- PASSWORD STRENGTH ---------------- */

  const passwordStrength = useMemo(() => {
    let score = 0;
    if (form.password.length >= 8) score++;
    if (/[A-Z]/.test(form.password)) score++;
    if (/[0-9]/.test(form.password)) score++;
    if (/[^A-Za-z0-9]/.test(form.password)) score++;
    return score;
  }, [form.password]);

  const strengthText =
    ["Very Weak", "Weak", "Medium", "Strong", "Very Strong"][passwordStrength];

  const strengthColor =
    [
      "bg-red-500",
      "bg-orange-500",
      "bg-yellow-500",
      "bg-green-500",
      "bg-green-700",
    ][passwordStrength];

  /* ---------------- SIGNUP HANDLER ---------------- */

const handleSignup = async () => {
  try {
    setLoading(true);

    // 1️⃣ Supabase Signup
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    const userId = data.user?.id;
    if (!userId) throw new Error("User ID missing");

    // 2️⃣ Upload Avatar FIRST
    let avatarUrl = "";

    if (avatarFile) {
      const fd = new FormData();
      fd.append("userId", userId);
      fd.append("file", avatarFile);

      const res = await fetch("/api/upload-avatar", {
        method: "POST",
        body: fd,
      });

      const img = await res.json();
      if (res.ok) avatarUrl = img.url;
    }

    // 3️⃣ SAVE USER IN MONGODB (NOW DATA EXISTS)
    const mongoRes = await fetch("/api/user/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        supabaseId: userId,
        email: form.email,
        firstName: form.firstName,
        middleName: form.middleName,
        lastName: form.lastName,
        phone: form.phone,
        avatar: avatarUrl,
      }),
    });

    if (!mongoRes.ok) {
      throw new Error("MongoDB save failed");
    }

    // 4️⃣ Update Supabase metadata (optional)
    await supabase.auth.updateUser({
      data: {
        first_name: form.firstName,
        middle_name: form.middleName,
        last_name: form.lastName,
        phone: form.phone,
        avatar: avatarUrl,
      },
    });

    toast.success("Account created successfully 🎉");
    router.push("/verify-email?email=" + encodeURIComponent(form.email));
  } catch (err) {
    console.error(err);
    toast.error("Signup failed");
  } finally {
    setLoading(false);
  }
};



  /* ---------------- UI ---------------- */

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <div className="flex justify-center">
          <img src="/favicon.ico" className="h-14" />
        </div>
        <CardTitle className="text-center text-2xl text-blue-700">
          Create Account
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* First Name */}
        {/* Name Fields – Row */}
<div className="grid grid-cols-3 gap-3">
  {/* First Name */}
  <div className="space-y-1 relative">
    <Label>First Name</Label>
    <Input
      value={form.firstName}
      onChange={(e) =>
        setForm({ ...form, firstName: e.target.value })
      }
    />
    {form.firstName && (
      <Check
        size={16}
        className="absolute right-2 top-9 text-green-600"
      />
    )}
  </div>

  {/* Middle Name */}
  <div className="space-y-1">
    <Label>Middle Name</Label>
    <Input
      value={form.middleName}
      onChange={(e) =>
        setForm({ ...form, middleName: e.target.value })
      }
    />
  </div>

  {/* Last Name */}
  <div className="space-y-1 relative">
    <Label>Last Name</Label>
    <Input
      value={form.lastName}
      onChange={(e) =>
        setForm({ ...form, lastName: e.target.value })
      }
    />
    {form.lastName && (
      <Check
        size={16}
        className="absolute right-2 top-9 text-green-600"
      />
    )}
  </div>
</div>

        {/* Email */}
        <div className="space-y-1 relative">
          <Label>Email</Label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          {isEmailValid ? (
            <Check className="absolute right-2 top-9 text-green-600" size={18} />
          ) : (
            form.email && (
              <p className="text-sm text-red-600 flex gap-1">
                <X size={14} /> Invalid email
              </p>
            )
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <Label>Phone</Label>
          <PhoneInput
            country="in"
            value={form.phone}
            onChange={(v) => setForm({ ...form, phone: v })}
            inputClass="!w-full !h-10"
          />
        </div>

        {/* Password */}
        <div className="space-y-1">
          <Label>Password</Label>
          <div className="relative">
            <Input
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-2 top-1/2 -translate-y-1/2"
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="w-full h-2 bg-gray-200 rounded">
            <div
              className={`h-2 rounded ${strengthColor}`}
              style={{ width: `${(passwordStrength / 4) * 100}%` }}
            />
          </div>

          <p className="text-xs">
            Strength: <strong>{strengthText}</strong>
          </p>
        </div>

        {/* Confirm Password */}
        <div className="space-y-1">
          <Label>Confirm Password</Label>
          <Input
            type={showConfirm ? "text" : "password"}
            value={form.confirm}
            onChange={(e) =>
              setForm({ ...form, confirm: e.target.value })
            }
          />
        </div>

        {/* Terms */}
        <div className="flex gap-2">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={() => setAcceptedTerms(!acceptedTerms)}
          />
          <p className="text-sm">
            I agree to{" "}
            <Link href="/terms-condition" className="text-blue-600 underline">
              Terms
            </Link>{" "}
            &{" "}
            <Link href="/privacy-policy" className="text-blue-600 underline">
              Privacy Policy
            </Link>
          </p>
        </div>

        <Button
          disabled={loading}
          onClick={handleSignup}
          className="w-full bg-blue-700"
        >
          {loading ? "Creating..." : "Create Account"}
        </Button>

        <Link href="/login" className="text-sm text-blue-700 underline block">
          Already registered? Login
        </Link>
      </CardContent>
    </Card>
  );
}
