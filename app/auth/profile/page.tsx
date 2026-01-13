"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function UpdateProfile() {
  const router = useRouter();

  const [userId, setUserId] = useState("");
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  /* NAME STATES */
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");

  /* OTHER STATES */
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [oldEmail, setOldEmail] = useState("");

  /* PASSWORD */
  const [oldPassword, setOldPassword] = useState("");
  const [verified, setVerified] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  /* OTP */
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState("");

  /* ---------------- SESSION MONITOR ---------------- */
  useEffect(() => {
  if (!userId) return;

  const loadMongoUser = async () => {
    setLoading(true);

    const res = await fetch("/api/user/me", {
      headers: {
        "x-user-id": userId, // Supabase user.id
      },
    });

    if (!res.ok) {
      toast.error("Failed to load user from database");
      setLoading(false);
      return;
    }

    const u = await res.json();

    setFirstName(u.firstName || "");
    setMiddleName(u.middleName || "");
    setLastName(u.lastName || "");
    setPhone(u.phone || "");
    setEmail(u.email || "");
    setOldEmail(u.email || "");

    setLoading(false);
  };

  loadMongoUser();
}, [userId]);


  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        toast.error("Please login again");
        router.push("/login");
        return;
      }

      setSession(data.session);
      setUserId(data.session.user.id);
    };

    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setSession(session);
      if (!session) {
        toast.error("Session expired. Please login again.");
        router.push("/login");
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  /* ---------------- LOAD USER METADATA ---------------- */

  // useEffect(() => {
  //   if (!userId) return;

  //   const loadUser = async () => {
  //     setLoading(true);

  //     const { data, error } = await supabase.auth.getUser();
  //     if (error || !data.user) {
  //       toast.error("Please login again");
  //       router.push("/login");
  //       return;
  //     }

  //     const m = data.user.user_metadata || {};

  //     setFirstName(m.first_name || "");
  //     setMiddleName(m.middle_name || "");
  //     setLastName(m.last_name || "");
  //     setPhone(m.phone || "");
  //     setEmail(data.user.email || "");
  //     setOldEmail(data.user.email || "");

  //     setLoading(false);
  //   };

  //   loadUser();
  // }, [userId, router]);

  /* ---------------- HELPERS ---------------- */

  const refreshSession = async () => {
    const { error } = await supabase.auth.refreshSession();
    return !error;
  };

  const fullName = [firstName, middleName, lastName].filter(Boolean).join(" ");

  /* ---------------- UPDATE NAME ---------------- */

  const updateName = async () => {
    if (!firstName || !lastName)
      return toast.error("First & Last name required");

    setLoading(true);

    const ok = await refreshSession();
    if (!ok) return router.push("/login");

    const { error } = await supabase.auth.updateUser({
      data: {
        first_name: firstName,
        middle_name: middleName,
        last_name: lastName,
        full_name: fullName,
      },
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Name updated successfully!");
    }

    setLoading(false);
  };

  /* ---------------- UPDATE PHONE ---------------- */

  const updatePhone = async () => {
    setLoading(true);

    await refreshSession();

    const { error } = await supabase.auth.updateUser({
      data: { phone },
    });

    if (error) toast.error(error.message);
    else toast.success("Phone updated successfully!");

    setLoading(false);
  };

  /* ---------------- EMAIL CHANGE ---------------- */

  const requestEmailChange = async () => {
    if (email === oldEmail) return toast.info("New email is same as current");

    setLoading(true);

    const ok = await refreshSession();
    if (!ok) return router.push("/login");

    const { error } = await supabase.auth.updateUser({ email });

    if (error) toast.error(error.message);
    else {
      toast.success("OTP sent to new email");
      setOtpMode(true);
    }

    setLoading(false);
  };

  const verifyOtp = async () => {
    if (otp.length !== 6) return toast.error("Invalid OTP");

    setLoading(true);

    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "email_change",
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Email updated successfully!");
      setOtp("");
      setOtpMode(false);

      const { data } = await supabase.auth.getUser();
      setOldEmail(data.user?.email || "");
      setEmail(data.user?.email || "");
    }

    setLoading(false);
  };

  /* ---------------- PASSWORD ---------------- */

  const changePassword = async () => {
    if (!verified) return toast.error("Please verify old password first");

    if (newPassword !== confirmPassword)
      return toast.error("Passwords do not match");

    if (newPassword.length < 6)
      return toast.error("Minimum 6 characters required");

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password updated successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setVerified(false);
    }

    setLoading(false);
  };

  /* ---------------- OTP MODE ---------------- */

  if (otpMode) {
    return (
      <div className="max-w-md mx-auto py-10 space-y-4">
        <h2 className="text-2xl font-bold text-center">Verify Email Change</h2>

        <Input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          maxLength={6}
          className="text-center text-lg"
        />

        <Button
          className="w-full"
          onClick={verifyOtp}
          disabled={otp.length !== 6 || loading}
        >
          Verify OTP
        </Button>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            setOtpMode(false);
            setOtp("");
            setEmail(oldEmail);
          }}
        >
          Cancel
        </Button>
      </div>
    );
  }
  const verifyOldPassword = async () => {
    if (!oldPassword) return toast.error("Enter old password");

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email, // current logged-in email
      password: oldPassword,
    });

    if (error) {
      toast.error("Old password is incorrect");
      setVerified(false);
    } else {
      toast.success("Old password verified");
      setVerified(true);
    }

    setLoading(false);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-xl mx-auto py-10 space-y-6">
      <h1 className="text-3xl font-bold">Update Profile</h1>

      {/* NAME */}
      <div className="border p-6 rounded-xl space-y-3">
        <Label>First Name</Label>
        <Input
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        <Label>Middle Name</Label>
        <Input
          value={middleName}
          onChange={(e) => setMiddleName(e.target.value)}
        />

        <Label>Last Name</Label>
        <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />

        <Button onClick={updateName} className="w-full">
          Update Name
        </Button>
      </div>

      {/* PHONE */}
      <div className="border p-6 rounded-xl space-y-3">
        <Label>Phone</Label>
        <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        <Button onClick={updatePhone} className="w-full">
          Update Phone
        </Button>
      </div>

      {/* EMAIL */}
      <div className="border p-6 rounded-xl space-y-3">
        <Label>Email</Label>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        <p className="text-sm text-gray-500">Current: {oldEmail}</p>
        <Button onClick={requestEmailChange} className="w-full">
          Change Email
        </Button>
      </div>

      {/* PASSWORD */}
      {/* OLD PASSWORD */}
      <Label>Old Password</Label>
      <Input
        type="password"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
        disabled={verified}
      />

      <Button onClick={verifyOldPassword} disabled={loading || verified}>
        Verify Old Password
      </Button>

      {/* NEW PASSWORD (SHOW ONLY AFTER VERIFY) */}
      {verified && (
        <>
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
        </>
      )}
    </div>
  );
}
