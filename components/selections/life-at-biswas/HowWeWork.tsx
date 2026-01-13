"use client";

import {
  Pin,
  Handshake,
  Hammer,
  Search,
} from "lucide-react";
import PillarsSection from "../common/PillarsSection";
export default function HowWeWork(){
    return(
       <PillarsSection
  heading="How We Work"
  subtitle="Pragmatic processes, collaboration, and continuous improvement guide our daily work."
  pillars={[
    {
      title: "Plan",
      description:
        "Set clear goals and define priorities for impact.",
      icon: Pin,
      iconColor: "#DC2626",
  iconBg: "#FEE2E2",
    },
    {
      title: "Collaborate",
      description:
        "Communicate simply. Align on goals, not guesswork.",
      icon: Handshake,
      iconColor:"#fff700",
      iconBg:"#cac9a0"
    },
    {
      title: "Build",
      description:
        "Ship features and deliverables with quality and speed..",
      icon: Hammer,

    },
    {
      title: "Review",
      description:
        "Collect feedback, iterate, and continuously improve.",
      icon: Search,
    },
  ]}
/>
    )
}

