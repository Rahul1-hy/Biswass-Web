"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import PhoneInput from "react-phone-input-2";
import { isValidPhoneNumber } from "libphonenumber-js";
import "react-phone-input-2/lib/style.css";

import {
  User,
  Mail,
  Briefcase,
  MapPin,
  UploadCloud,
  FileText,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const jobs = [
  { title: "Technology Consultant", location: "Kolkata • Full time • On-site" },
  { title: "Customer Support Executive", location: "Kolkata • Full time • On-site" },
  { title: "Business Development Executive", location: "Kolkata • Full time • On-site" },
  { title: "Digital Marketing Executive", location: "Kolkata • Full time • On-site" },
  { title: "Graphic Designer / Video Editor", location: "Kolkata • Full time • On-site" },
  { title: "Accounts & Billing Executive", location: "Kolkata • Full time • On-site" },
  { title: "Tender Executive", location: "Kolkata • Full time • On-site" },
  { title: "Product & Pricing Analyst", location: "Kolkata • Full time • On-site" },
  { title: "Operations Manager", location: "Kolkata • Full time • On-site" },
  { title: "Customer Success Executive", location: "Kolkata • Full time • On-site" },
];


export default function CurrentOpenings() {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [fileError, setFileError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const renameFile = (file: File, fullName: string, phone: string) => {
    const ext = file.name.split(".").pop();
    const safeName = fullName.replace(/\s+/g, "_");
    const newName = `${safeName}_${phone}.${ext}`;

    return new File([file], newName, { type: file.type });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!phone || !isValidPhoneNumber("+" + phone))
      newErrors.phone = "Enter a valid phone number";

    if (!selectedFile) newErrors.file = "Please upload your CV";

    if (selectedFile && selectedFile.size > 2 * 1024 * 1024)
      newErrors.file = "CV must be under 2MB";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setProgress(30);

    const formData = new FormData(e.currentTarget);
    formData.append("role", selectedRole!);
    formData.append("phone", phone);
    formData.append("cv", selectedFile!);

    setProgress(70);

    const res = await fetch("/api/apply", {
      method: "POST",
      body: formData,
    });

    setProgress(100);
    setLoading(false);

    if (res.ok) {
      const name = formData.get("name");
      router.push(`/thank-you?name=${encodeURIComponent(String(name))}`);
      setSelectedRole(null);
      setPhone("");
      setSelectedFile(null);
      setProgress(0);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-extrabold text-[#0E38B1]">
          {selectedRole ? `Apply for ${selectedRole}` : "Current Openings"}
        </h2>

        {/* JOB LIST */}
        {!selectedRole && (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {jobs.map((job, i) => (
              <motion.div key={i} whileHover={{ y: -6 }}>
                <Card>
                  <CardContent className="p-6 flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-[#0E38B1] flex items-center gap-2">
                        <Briefcase className="h-4 w-4" />
                        {job.title}
                      </h3>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </p>
                    </div>

                    <Button
                      onClick={() => {
                        setSelectedRole(job.title);
                        setTimeout(() => {
                          formRef.current?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }, 100);
                      }}
                    >
                      Apply
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* APPLY FORM */}
        {selectedRole && (
          <div ref={formRef} className="mt-12 mx-auto max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* NAME */}
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input name="name" className="pl-9" placeholder="John Doe" required />
                </div>
              </div>

              {/* EMAIL */}
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input type="email" name="email"
                   className="pl-9" 
                   placeholder="rahul12@gmail.com" required />
                </div>
              </div>

              {/* PHONE */}
              <div className="space-y-2">
                <Label>Phone</Label>
                <PhoneInput
                  country="in"
                  value={phone}
                  onChange={setPhone}
                  inputClass="!w-full !h-10 !text-sm"
                  containerClass="!w-full"
                  placeholder="1234567890"
                />
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone}</p>
                )}
              </div>

              {/* FILE UPLOAD */}
              <div className="space-y-2">
                <Label>Upload CV (PDF / DOC, max 2MB)</Label>

                <div
                  className={`relative border-2 border-dashed rounded-xl p-5 transition ${
                    errors.file
                      ? "border-red-300 bg-red-50"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <UploadCloud className="h-8 w-8 text-gray-400" />
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) =>
                        setSelectedFile(e.target.files?.[0] || null)
                      }
                    />
                    <span className="text-xs text-gray-500">
                      Click to upload or drag & drop
                    </span>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;

                      // rename using name + phone
                      const form = e.currentTarget.form;
                      const name = (
                        form?.elements.namedItem("name") as HTMLInputElement
                      )?.value;

                      if (!name || !phone) {
                        setErrors({
                          file: "Enter name & phone before uploading CV",
                        });
                        return;
                      }

                      const renamed = renameFile(file, name, phone);
                      setSelectedFile(renamed);
                    }}
                  />
                </div>

                {/* FILE NAME */}
                {selectedFile && (
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <FileText size={14} /> {selectedFile.name}
                  </p>
                )}

                {/* PDF PREVIEW */}
                {selectedFile && selectedFile.type === "application/pdf" && (
                  <iframe
                    src={URL.createObjectURL(selectedFile)}
                    className="w-full h-64 border rounded-xl mt-3"
                  />
                )}

                {errors.file && (
                  <p className="text-sm text-red-500">{errors.file}</p>
                )}
              </div>

              {/* PROGRESS */}
              {loading && (
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#0E38B1] h-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              {/* ACTIONS */}
              <div className="flex gap-4">
                <Button type="submit" disabled={loading}>
                  {loading ? "Submitting..." : "Submit Application"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedRole(null)}
                >
                  Back
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
