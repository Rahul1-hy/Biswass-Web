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
  FileText,
  AlertCircle,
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

export default function SubmitQueryForm() {
  const router = useRouter()

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    priority: "",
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

    if (!form.subject.trim())
      newErrors.subject = "Subject is required"

    if (!form.priority)
      newErrors.priority = "Select priority"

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

    const res = await fetch("/api/submit-query", {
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
  router.push(
    `/thank-you/thanku?name=${encodeURIComponent(form.fullName)}&ticket=${data.ticketNo}`
  )
} else {
  setError(data?.error || "Something went wrong")
}

  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pb-16">
      <Card className="w-full max-w-xl rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-primary">
            Raise a Ticket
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

            {/* SUBJECT */}
            <div className="space-y-2">
              <Label>Subject / Problem</Label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-9"
                  value={form.subject}
                  onChange={(e) =>
                    handleChange("subject", e.target.value)
                  }
                />
              </div>
              {errors.subject && (
                <p className="text-sm text-red-500">{errors.subject}</p>
              )}
            </div>

            {/* PRIORITY */}
            <div className="space-y-2">
              <Label>Priority</Label>
              <Select
                value={form.priority}
                onValueChange={(value) =>
                  handleChange("priority", value)
                }
              >
                <SelectTrigger className="w-full">
                  <AlertCircle className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
              {errors.priority && (
                <p className="text-sm text-red-500">{errors.priority}</p>
              )}
            </div>

            {/* MESSAGE */}
            <div className="space-y-2">
              <Label>Message / Details</Label>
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
              {loading ? "Submitting..." : "Submit Query"}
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
