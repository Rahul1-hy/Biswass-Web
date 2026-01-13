"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import PhoneInput from "react-phone-input-2"
import { isValidPhoneNumber } from "libphonenumber-js"
import "react-phone-input-2/lib/style.css"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import {
  User,
  Mail,
  UploadCloud,
  Loader2,
  Check,
  FileText,
} from "lucide-react"

export default function FresherForm() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)

  const [email, setEmail] = useState("")
  const [emailValid, setEmailValid] = useState<boolean | null>(null)

  const [phone, setPhone] = useState("")
  const [phoneValid, setPhoneValid] = useState<boolean | null>(null)

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)

  /* ------------------ SUBMIT ------------------ */
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!emailValid || !phoneValid || !selectedFile) {
      alert("Please fix errors before submitting")
      return
    }

    setLoading(true)
    setProgress(10)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string

    // 1. MANUAL EMAIL SAFETY NET (Optional, but recommended if state is available)
    // If the name attribute fails for any reason, this ensures it is sent.
    formData.set("email", email)

    // rename file
    const ext = selectedFile.name.split(".").pop()
    const renamedFile = new File(
      [selectedFile],
      `${name.replace(/\s+/g, "_")}_${Date.now()}.${ext}`,
      { type: selectedFile.type }
    )

    formData.set("cv", renamedFile)
    formData.set("phone", `+${phone}`)

    // fake progress (UX)
    const timer = setInterval(() => {
      setProgress((p) => (p < 90 ? p + 10 : p))
    }, 300)

    try {
      const res = await fetch("/api/fresher", {
        method: "POST",
        body: formData,
      })

      if (res.ok) {
        setProgress(100)

        // ✅ RESET FILE AFTER SUBMIT
        setSelectedFile(null)
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }

        setTimeout(() => {
          router.push(`/thank-you?name=${encodeURIComponent(name)}`)
        }, 600)
      }
    } finally {
      clearInterval(timer)
      setLoading(false)
    }
  }

  return (
    <section className="py-20 bg-gray-50/60">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E38B1]">
            Freshers? Submit Your CV
          </h2>
          <p className="text-gray-600 mt-3 max-w-lg mx-auto">
            Start your career with us 🚀
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-6 bg-white p-8 rounded-2xl shadow-sm border"
        >
          {/* NAME */}
          <div className="space-y-1.5">
            <Label>Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input name="name" className="pl-10 h-11 rounded-xl" placeholder="Rahul kumar" required />
            </div>
          </div>


          {/* EMAIL */}
          <div className="space-y-1.5">
            <Label>Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              {emailValid && (
                <Check className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-600" />
              )}
              <Input
                type="email"
                name="email"  // <--- CRITICAL FIX HERE
                value={email}
                 placeholder="Enter your mail id"
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value))
                }}
                className={`pl-10 pr-10 h-11 rounded-xl border ${
                  emailValid === null
                    ? "border-gray-300"
                    : emailValid
                    ? "border-green-500 ring-1 ring-green-500"
                    : "border-red-500 ring-1 ring-red-500"
                }`}
                required
              />
            </div>
          </div>

          {/* PHONE */}
           <div className="space-y-1.5">
            <Label className="text-sm font-semibold">Phone Number</Label>
            <div className="relative">
              {phoneValid && (
                <Check className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-green-600 z-20" />
              )}

              <PhoneInput
                country="in"
                value={phone}
                onChange={(v) => {
                  setPhone(v)
                  if (v.length > 5) {
                    try {
                      setPhoneValid(isValidPhoneNumber(`+${v}`))
                    }
                    catch {
                      setPhoneValid(false)
                    }
                  } else {
                    setPhoneValid(null)
                  }
                }}
                enableSearch
                countryCodeEditable={false}
                placeholder=""
                containerClass="!w-full"
                inputClass={`
                  !w-full !h-11 !pl-14 !pr-12 !rounded-xl !bg-white !text-sm !border
                  ${
                    phoneValid === null
                      ? "!border-gray-300"
                      : phoneValid
                      ? "!border-green-500 !ring-1 !ring-green-500"
                      : "!border-red-500 !ring-1 !ring-red-500"
                  }
                `}
                buttonClass="!bg-transparent !border-0 !pl-3 !pr-2"
              />
            </div>
          </div>

          {/* FILE */}
           <div className="space-y-2">
            <Label className="text-sm font-semibold">
              Upload CV (PDF / Word, max 2MB)
            </Label>

            <div
              className={`relative border-2 border-dashed rounded-xl p-5 transition-colors ${
                fileError
                  ? "border-red-300 bg-red-50/40"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="flex flex-col items-center gap-2">
                <UploadCloud className="h-8 w-8 text-gray-400" />
                <input
                  type="file"
                  name="cv"
                  ref={fileInputRef}
                  accept=".pdf,.doc,.docx"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={(e) => {
                    setFileError(null)
                    setSelectedFile(e.target.files?.[0] || null)
                  }}
                />
                <span className="text-xs text-gray-500 text-center">
                  Click to upload or drag & drop
                </span>
              </div>
            </div>

            {/* FILE NAME */}
            {selectedFile && (
              <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                <FileText size={14} /> {selectedFile.name}
              </p>
            )}
          </div>

          {/* PDF PREVIEW */}
          {selectedFile && selectedFile.type === "application/pdf" && (
            <iframe
              src={URL.createObjectURL(selectedFile)}
              className="w-full h-64 border rounded-xl"
            />
          )}

          {/* PROGRESS BAR */}
          {loading && (
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#0E38B1] h-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {/* SUBMIT */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl font-bold bg-[#0E38B1]"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="animate-spin h-4 w-4" />
                Processing...
              </span>
            ) : (
              "Submit Application"
            )}
          </Button>
        </form>
      </div>
    </section>
  )
}