"use client"

import { Pin, Target, Hammer, Heart } from "lucide-react"
import PillarsSection from "@/components/selections/common/PillarsSection"
export default function ConsultationPillar() {
  return (
    <PillarsSection
      
      pillars={[
        {
          title: "OExpert Guidance",
          description:
            "Our team provides expert advice in IT, technology solutions, and business strategies tailored to your needs.",
          icon: Pin,
          iconColor: "#0E38B1",
          iconBg: "rgba(14, 56, 177, 0.12)",
            iconFill:true 
        },
        {
          title: "Clarity",
          description:
            "Communicate simply. Align on goals, not guesswork.",
          icon: Target,
          iconColor: "#16a34a",
          iconBg: "rgba(22, 163, 74, 0.12)",
        },
       
      ]}
    />
  )
}
