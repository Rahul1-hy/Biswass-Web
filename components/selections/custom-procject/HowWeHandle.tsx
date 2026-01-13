"use client"

import { Lightbulb, FilePenLine, Hammer, Rocket } from "lucide-react"
import PillarsSection from "@/components/selections/common/PillarsSection"
export default function HowWeHandle() {
  return (
    <PillarsSection
      heading="How We Handle Custom Projects"
      pillars={[
        {
          title: "Idea Discussion",
          description:
            "Share your project idea and requirements with our experts.",
          icon: Lightbulb,
          iconColor: "#FFDF00",
       
            iconFill:true 
        },
        {
          title: "Planning & Proposal",
          description:
            "We analyze your requirements and provide a detailed proposal.",
          icon: FilePenLine,
          iconColor: "#6B7280",
         
          iconFill:true,
        },
        {
            title:"Development",
            description:"Our team builds your project with quality, speed, and innovation.",
            icon:Hammer,
            iconColor:"#708090",
           
            iconFill:true,

        },
        {
            title:"Delivery & Support",
            description:"We deliver your project and provide ongoing support as needed.",
            icon:Rocket,
            iconColor:"#DC143C",
            
            iconFill:false,
        }
       
      ]}
    />
  )
}
