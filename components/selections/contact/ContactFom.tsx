"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import PhoneInput from "react-phone-input-2";
import { isValidPhoneNumber } from "libphonenumber-js";
import "react-phone-input-2/lib/style.css";

import {
  User,
  Mail,
  Phone,
  MessageSquare,
  FileText,
  ArrowRight,
  Check,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  // 🔹 FIELD STATES
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneValid, setPhoneValid] = useState<boolean | null>(null);

  // 🔹 DERIVED VALIDATION
  const firstNameValid = firstName.length >= 2;
  const lastNameValid = lastName.length >= 2;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const subjectValid = subject.length > 0;
  const messageValid = message.length >= 10;

  const formValid =
    firstNameValid &&
    lastNameValid &&
    emailValid &&
    subjectValid &&
    messageValid &&
    phoneValid;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formValid) return;

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone: `+${phone}`,
          subject,
          message,
        }),
      });

      if (res.ok) {
        router.push(`/thank-you?name=${encodeURIComponent(firstName)}`);
      }
    } catch (error) {
      console.error("Submission failed", error);
    } finally {
      setLoading(false);
    }
  }

  const getFieldClass = (isValid: boolean | null, hasValue: any) => {
    const base = "h-12 pl-11 rounded-xl bg-muted/40 border transition-all";
    if (!hasValue) return `${base} border-border/60`;
    return isValid
      ? `${base} border-green-500 ring-1 ring-green-500`
      : `${base} border-red-500 ring-1 ring-red-500`;
  };

  return (
    <Card className="rounded-2xl border border-border/60 shadow-sm">
      <CardContent className="p-10">
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          {/* NAME ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="firstName" className="text-sm font-semibold">
                First Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                {firstNameValid && (
                  <Check className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-green-600" />
                )}
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className={getFieldClass(firstNameValid, firstName)}
                  
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="lastName" className="text-sm font-semibold">
                Last Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                {lastNameValid && (
                  <Check className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-green-600" />
                )}
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className={getFieldClass(lastNameValid, lastName)}
                />
              </div>
            </div>
          </div>

          {/* CONTACT ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-semibold">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                {emailValid && (
                  <Check className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-green-600" />
                )}
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={getFieldClass(emailValid, email)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold">Phone Number</label>
              <div className="relative">
                
                {phoneValid && (
                  <Check className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-green-600 z-20" />
                )}
                <PhoneInput
                  country="in"
                  value={phone}
                  onChange={(v) => {
                    setPhone(v);
                    if (v.length > 5) {
                      try {
                        setPhoneValid(isValidPhoneNumber(`+${v}`));
                      } catch {
                        setPhoneValid(false);
                      }
                    } else {
                      setPhoneValid(null);
                    }
                  }}
                  enableSearch
                  countryCodeEditable={false}
                  placeholder="Enter phone number"
                  containerClass="!w-full"
                  inputClass={`
                    !w-full !h-12 !rounded-xl !bg-muted/40 !text-sm !border !transition-all
                    ${
                      phoneValid === null
                        ? "!border-border/60"
                        : phoneValid
                        ? "!border-green-500 !ring-1 !ring-green-500"
                        : "!border-red-500 !ring-1 !ring-red-500"
                    }
                  `}
                  buttonClass="!bg-transparent !border-0 "
                  dropdownClass="!z-50 !rounded-lg !shadow-xl"
                />
              </div>
            </div>
          </div>

          {/* SUBJECT */}
          <div className="space-y-1.5">
            <label htmlFor="subject" className="text-sm font-semibold">
              Subject
            </label>
            <div className="relative">
              <FileText className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              {subjectValid && (
                <Check className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-green-600" />
              )}
              <Input
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={getFieldClass(subjectValid, subject)}
              />
            </div>
          </div>

          {/* MESSAGE */}
          <div className="space-y-1.5">
            <label htmlFor="message" className="text-sm font-semibold">
              Message
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-4 top-4 h-4 w-4 text-muted-foreground" />
              {messageValid && (
                <Check className="absolute right-4 top-4 h-4 w-4 text-green-600" />
              )}
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className={`pl-11 rounded-xl bg-muted/40 transition-all ${getFieldClass(
                  messageValid,
                  message
                )}`}
              />
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <Button
              type="submit"
              disabled={!formValid || loading}
              className="h-12 px-10 rounded-xl font-bold gap-2 shadow-lg transition-transform active:scale-95"
            >
              {loading ? "Sending..." : "Send Message"}
              {!loading && <ArrowRight size={18} />}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
