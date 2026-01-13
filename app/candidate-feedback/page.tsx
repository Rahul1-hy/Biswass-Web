"use client"
"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import PhoneInput from "react-phone-input-2"
import { isValidPhoneNumber } from "libphonenumber-js"
import "react-phone-input-2/lib/style.css"
import Career from "@/components/selections/CareerCta/Career";

import { User, Mail, Phone, MessageSquare, Star } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function CandidateFeedbackPage() {
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    rating: "",
    feedback: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"

    if (!formData.phone || !isValidPhoneNumber("+" + formData.phone)) {
      newErrors.phone = "Enter a valid phone number"
    }

    if (!formData.rating) newErrors.rating = "Please select a rating"
    if (!formData.feedback.trim())
      newErrors.feedback = "Feedback is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const res = await fetch("/api/candidate-feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (res.ok) {
      router.push(`/thank-you?name=${encodeURIComponent(formData.name)}`)
      setFormData({
        name: "",
        phone: "",
        email: "",
        rating: "",
        feedback: "",
      })
    }
  }

  return (
    <>
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-[600px] px-4">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-center text-2xl font-semibold mb-6">
              Candidate Feedback Form
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* FULL NAME */}
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    value={formData.name}
                    onChange={(e) =>
                      handleChange("name", e.target.value)
                    }
                  />
                </div>
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              {/* PHONE */}
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <div className="relative">
                  {/* <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground z-10" /> */}
                  <PhoneInput
                    country="in"
                    value={formData.phone}
                    onChange={(value) =>
                      handleChange("phone", value)
                    }
                    inputClass="!w-full !h-10 !pl-12 !text-sm !rounded-md"
                    containerClass="!w-full"
                    buttonClass="!border-r"
                  />
                </div>
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone}</p>
                )}
              </div>

              {/* EMAIL */}
              <div className="space-y-2">
                <Label>Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    className="pl-9"
                    value={formData.email}
                    onChange={(e) =>
                      handleChange("email", e.target.value)
                    }
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              {/* RATING */}
              <div className="space-y-2">
                <Label>Interview Rating</Label>
                <Select
                  value={formData.rating}
                  onValueChange={(value) =>
                    handleChange("rating", value)
                  }
                >
                  <SelectTrigger className="w-full">
                    <Star className="mr-2 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Select rating" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">⭐⭐⭐⭐⭐ Excellent</SelectItem>
                    <SelectItem value="4">⭐⭐⭐⭐ Very Good</SelectItem>
                    <SelectItem value="3">⭐⭐⭐ Good</SelectItem>
                    <SelectItem value="2">⭐⭐ Average</SelectItem>
                    <SelectItem value="1">⭐ Poor</SelectItem>
                  </SelectContent>
                </Select>
                {errors.rating && (
                  <p className="text-sm text-red-500">{errors.rating}</p>
                )}
              </div>

              {/* FEEDBACK */}
              <div className="space-y-2">
                <Label>Feedback</Label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Textarea
                    className="pl-9"
                    rows={4}
                    value={formData.feedback}
                    onChange={(e) =>
                      handleChange("feedback", e.target.value)
                    }
                  />
                </div>
                {errors.feedback && (
                  <p className="text-sm text-red-500">{errors.feedback}</p>
                )}
              </div>

              <Button type="submit" className="w-full">
                Submit Feedback
              </Button>
            </form>
          </CardContent>
        </Card>
        
      </div>
      
    </section>
    <Career/>
    </>
  )
}
