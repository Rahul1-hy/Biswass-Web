"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import PhoneInput from "react-phone-input-2"
import { isValidPhoneNumber } from "libphonenumber-js"
import "react-phone-input-2/lib/style.css"

import {
  User,
  Mail,
  Phone,
  MessageSquare,
  Globe,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export default function BookConsultationForm() {
  const router = useRouter()

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    topic: "",
    country: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!form.fullName.trim())
      newErrors.fullName = "Full name is required"

    if (!form.email.trim())
      newErrors.email = "Email is required"

    if (!form.phone || !isValidPhoneNumber("+" + form.phone))
      newErrors.phone = "Enter a valid phone number"

    if (!form.topic.trim())
      newErrors.topic = "Consultation topic is required"

    if (!form.country)
      newErrors.country = "Please select a country"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setMessage(null)

    const res = await fetch("/api/book-consultation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    let data: any = null
    try {
      data = await res.json()
    } catch {}

    setLoading(false)

    if (res.ok) {
      const name = encodeURIComponent(form.fullName)
      router.push(`/thank-you?name=${name}`)
    } else {
      setMessage(data?.error || "Something went wrong")
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-xl px-4">
        <Card className="border shadow-sm rounded-2xl">
          <CardContent className="p-8">
            <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#0E38B1] mb-8">
              Book Your Consultation
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>

              {/* FULL NAME */}
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    value={form.fullName}
                    onChange={(e) =>
                      handleChange("fullName", e.target.value)
                    }
                  />
                </div>
                {errors.fullName && (
                  <p className="text-sm text-red-500">{errors.fullName}</p>
                )}
              </div>

              {/* EMAIL */}
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    className="pl-9"
                    value={form.email}
                    onChange={(e) =>
                      handleChange("email", e.target.value)
                    }
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              {/* PHONE */}
              <div className="space-y-2">
                <Label>Phone</Label>
                <div className="relative">
                  <PhoneInput
                    country="in"
                    value={form.phone}
                    onChange={(value) =>
                      handleChange("phone", value)
                    }
                    inputClass="!w-full !h-10 !pl-12 !text-sm !rounded-md"
                    containerClass="!w-full"
                  />
                </div>
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone}</p>
                )}
              </div>

              {/* TOPIC */}
              <div className="space-y-2">
                <Label>Consultation Topic</Label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    value={form.topic}
                    onChange={(e) =>
                      handleChange("topic", e.target.value)
                    }
                  />
                </div>
                {errors.topic && (
                  <p className="text-sm text-red-500">{errors.topic}</p>
                )}
              </div>

              {/* COUNTRY */}
              <div className="space-y-2">
                <Label>Country</Label>
                <Select
                  value={form.country}
                  onValueChange={(value) =>
                    handleChange("country", value)
                  }
                >
                  <SelectTrigger className="w-full">
                    <Globe className="mr-2 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="USA">United States</SelectItem>
                    <SelectItem value="UK">United Kingdom</SelectItem>
                    <SelectItem value="Canada">Canada</SelectItem>
                    <SelectItem value="Others">Others</SelectItem>
                  </SelectContent>
                </Select>
                {errors.country && (
                  <p className="text-sm text-red-500">{errors.country}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="mt-6 w-full bg-[#0E38B1]"
              >
                {loading ? "Submitting..." : "Submit Request"}
              </Button>

              {message && (
                <p className="text-center text-sm text-red-600">
                  {message}
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
