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
  Building2,
  Handshake,
  Globe,
  MessageSquare,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export default function BecomePartnerForm() {
  const router = useRouter()

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    partnershipType: "",
    country: "",
    message: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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

    if (!form.companyName.trim())
      newErrors.companyName = "Company name is required"

    if (!form.partnershipType)
      newErrors.partnershipType = "Select partnership type"

    if (!form.country)
      newErrors.country = "Select country"

    if (!form.message.trim())
      newErrors.message = "Message is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setError(null)

    const res = await fetch("/api/become-partner", {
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
      router.push("/thank-you")
    } else {
      setError(data?.error || "Something went wrong")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4  pb-16">
      <Card className="w-full max-w-xl rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-700">
            Become Our Partner
          </CardTitle>
        </CardHeader>

        <CardContent>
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
                {/* <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground z-10" /> */}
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

            {/* COMPANY */}
            <div className="space-y-2">
              <Label>Company Name</Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-9"
                  value={form.companyName}
                  onChange={(e) =>
                    handleChange("companyName", e.target.value)
                  }
                />
              </div>
              {errors.companyName && (
                <p className="text-sm text-red-500">
                  {errors.companyName}
                </p>
              )}
            </div>

            {/* PARTNERSHIP TYPE */}
            <div className="space-y-2">
              <Label>Partnership Type</Label>
              <Select
                value={form.partnershipType}
                onValueChange={(value) =>
                  handleChange("partnershipType", value)
                }
              >
                <SelectTrigger className="w-full">
                  <Handshake className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">
                    Technology Partner
                  </SelectItem>
                  <SelectItem value="reseller">
                    Reseller Partner
                  </SelectItem>
                  <SelectItem value="strategic">
                    Strategic Partner
                  </SelectItem>
                  <SelectItem value="consulting">
                    Consulting Partner
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.partnershipType && (
                <p className="text-sm text-red-500">
                  {errors.partnershipType}
                </p>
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
                  <SelectItem value="india">India</SelectItem>
                  <SelectItem value="usa">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="canada">Canada</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.country && (
                <p className="text-sm text-red-500">
                  {errors.country}
                </p>
              )}
            </div>

            {/* MESSAGE */}
            <div className="space-y-2">
              <Label>Message</Label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Textarea
                  className="pl-9 min-h-[120px]"
                  value={form.message}
                  onChange={(e) =>
                    handleChange("message", e.target.value)
                  }
                />
              </div>
              {errors.message && (
                <p className="text-sm text-red-500">{errors.message}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-700 hover:bg-blue-800 w-full"
            >
              {loading
                ? "Submitting..."
                : "Submit Partnership Request"}
            </Button>

            {error && (
              <p className="text-center text-sm text-red-600">
                {error}
              </p>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
