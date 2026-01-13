"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function UpdateProfile() {
  const [userId, setUserId] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  const [email, setEmail] = useState("");
  const [oldEmail, setOldEmail] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState("");

  /* LOAD USER + PROFILE */
  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data?.user;

      if (!user) {
        toast.error("Login first");
        return;
      }

      setUserId(user.id);
      setEmail(user.email || "");
      setOldEmail(user.email || "");

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, phone")
        .eq("id", user.id)
        .maybeSingle();

      if (profile) {
        setFullName(profile.full_name || "");
        setPhone(profile.phone || "");
      }
    };

    load();
  }, []);

  /* NAME UPDATE (profile + auth metadata) */
  const updateName = async () => {
    if (!userId) return toast.error("User missing");

    // ensure row exists & update name
    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: userId,
        full_name: fullName || null,
        updated_at: new Date().toISOString(),
      });

    console.log("UPDATE NAME CLICKED");
    console.log("NAME UPDATE ERROR:", error);

    if (error) return toast.error(error.message);

    // update auth metadata (so header name updates)
    await supabase.auth.updateUser({
      data: { full_name: fullName },
    });

    toast.success("Name updated");
  };

  /* PHONE UPDATE */
  const updatePhone = async () => {
    if (!userId) return toast.error("User missing");

    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: userId,
        phone: phone || null,
        updated_at: new Date().toISOString(),
      });

    console.log("PHONE UPDATE ERROR:", error);

    if (error) return toast.error(error.message);

    toast.success("Phone updated");
  };

  /* EMAIL UPDATE REQUEST */
  const requestEmailChange = async () => {
    if (!userId) return toast.error("User missing");
    if (email === oldEmail) return toast.info("Same email");

    const { error } = await supabase.auth.updateUser({ email });

    if (error) return toast.error(error.message);

    toast.info("OTP sent to email");
    setOtpMode(true);
  };

  /* VERIFY EMAIL OTP */
  const verifyOtp = async () => {
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "email_change_token", // <- required for email change OTP
    });

    if (error) return toast.error(error.message);

    toast.success("Email verified");

    setOldEmail(email);
    setOtp("");
    setOtpMode(false);
  };

  /* PASSWORD UPDATE */
  const changePassword = async () => {
    if (newPassword !== confirmPassword)
      return toast.error("Passwords do not match");

    if (newPassword.length < 6)
      return toast.error("Min 6 characters required");

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) return toast.error(error.message);

    toast.success("Password updated");

    setNewPassword("");
    setConfirmPassword("");
  };

  /* OTP SCREEN */
  if (otpMode)
    return (
      <div className="max-w-md mx-auto py-10 space-y-3">
        <h2 className="text-xl font-semibold">Verify OTP</h2>

        <Input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter OTP"
        />

        <Button className="w-full" onClick={verifyOtp}>
          Verify
        </Button>
      </div>
    );

  /* MAIN UI */
  return (
    <div className="max-w-xl mx-auto py-10 space-y-6">
      {/* NAME */}
      <div className="border p-4 rounded-xl space-y-2">
        <Label>Full Name</Label>
        <Input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <Button onClick={updateName}>Update Name</Button>
      </div>

      {/* PHONE */}
      <div className="border p-4 rounded-xl space-y-2">
        <Label>Phone Number</Label>
        <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        <Button onClick={updatePhone}>Update Phone</Button>
      </div>

      {/* EMAIL */}
      <div className="border p-4 rounded-xl space-y-2">
        <Label>Email</Label>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button onClick={requestEmailChange}>Change Email</Button>
      </div>

      {/* PASSWORD */}
      <div className="border p-4 rounded-xl space-y-2">
        <Label>New Password</Label>
        <Input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <Label>Confirm Password</Label>
        <Input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Button onClick={changePassword}>Change Password</Button>
      </div>
    </div>
  );
}
