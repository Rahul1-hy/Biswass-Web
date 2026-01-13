"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";

export default function VerifyEmailPage() {
  const params = useSearchParams();
  const router = useRouter();

  const email = params.get("email") || "";

  const [otp, setOtp] = useState(Array(6).fill(""));
  const inputRefs = Array.from({ length: 6 }, () =>
    useRef<HTMLInputElement | null>(null)
  );

  const [seconds, setSeconds] = useState(60);
  const [resending, setResending] = useState(false);

  // countdown timer
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  // handle typing in OTP boxes
  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);

    if (value && index < 5) inputRefs[index + 1].current?.focus();

    // auto submit when 6 digits entered
    if (updated.join("").length === 6) verifyOtp(updated.join(""));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const paste = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d{6}$/.test(paste)) return;

    setOtp(paste.split(""));
    verifyOtp(paste);
  };

  // verify OTP
  const verifyOtp = async (token: string) => {
    if (token.length !== 6) return;

    const { error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: "email",
    });

    if (error) {
      toast.error("Invalid or expired code");
      return;
    }

    toast.success("Email verified 🎉");

// refresh session
const { data } = await supabase.auth.getUser();

await supabase.auth.updateUser({
  data: {
    full_name: data.user?.user_metadata?.full_name || "",
    phone: data.user?.user_metadata?.phone || "",
    avatar: data.user?.user_metadata?.avatar || "",
  },
});

router.push("/");

  };

  // resend OTP
  const resendOtp = async () => {
    setResending(true);

    await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });

    toast.success("OTP resent to your email 📩");
    setSeconds(60);
    setResending(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">

        <h2 className="text-center text-2xl font-semibold">
          Email Verification
        </h2>

        <p className="text-center text-sm">
          Enter the 6-digit code sent to <strong>{email}</strong>
        </p>

        <div className="flex justify-center gap-2">
          {otp.map((v, i) => (
            <input
              key={i}
              ref={inputRefs[i]}
              value={v}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              onPaste={handlePaste}
              maxLength={1}
              inputMode="numeric"
              className="w-10 h-12 border rounded text-center text-lg outline-none"
            />
          ))}
        </div>

        {/* timer + resend */}
        <div className="text-center space-y-2">
          {seconds > 0 ? (
            <p className="text-sm">
              Resend code in <strong>{seconds}s</strong>
            </p>
          ) : (
            <Button variant="outline" disabled={resending} onClick={resendOtp}>
              Resend OTP
            </Button>
          )}
        </div>

        {/* manual verify button */}
        <Button className="w-full" onClick={() => verifyOtp(otp.join(""))}>
          Verify Email
        </Button>
      </div>
    </div>
  );
}
