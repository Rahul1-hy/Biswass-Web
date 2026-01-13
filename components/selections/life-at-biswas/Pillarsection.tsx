"use client";

import {
  Handshake,
  Target,
  Hammer,
  Heart,
} from "lucide-react";
import PillarsSection from "../common/PillarsSection";
export default function PillarsSectionProps(){
    return(
       <PillarsSection
  heading="Our Pillars"
  subtitle="The behaviors that shape our everyday decisions."
  pillars={[
    {
      title: "Ownership",
      description:
        "Be accountable end-to-end. Prioritize impact over activity.",
      icon: Handshake,
    },
    {
      title: "Clarity",
      description:
        "Communicate simply. Align on goals, not guesswork.",
      icon: Target,
    },
    {
      title: "Craft",
      description:
        "Ship reliable, thoughtful work. Details matter.",
      icon: Hammer,
    },
    {
      title: "Empathy",
      description:
        "Respect users and teammates. Listen, then build.",
      icon: Heart,
    },
  ]}
/>
    )
}

