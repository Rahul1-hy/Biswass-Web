"use client";

import {
  Search,
  MessageCircle,
  FilePenLine,
  PartyPopper,
} from "lucide-react";
import PillarsSection from "../common/PillarsSection";
export default function OurHirring(){
    return(
       <PillarsSection
  heading="Our Hiring"
  pillars={[
    {
      title: "Discover",
      description:
        "We identify the right talent by understanding skills, experience, and potential.",
      icon: Search,
    },
    {
      title: "Engage",
      description:
        "We connect with candidates through calls, emails, and interactive sessions to explain our culture and opportunities.",
      icon: MessageCircle,
    },
    {
      title: "Assess",
      description:
        "Candidates undergo skill assessments, practical tests, and interviews to evaluate capability and fit.",
      icon: FilePenLine,
    },
    {
      title: "Offer & Onboard",
      description:
        "We provide clear offers and smooth onboarding to ensure new hires start with clarity and excitement.",
      icon: PartyPopper,
    },
  ]}
/>
    )
}

