"use client";

import {
  Cloud,
  BarChart3,
  ShieldCheck,
  Code2,
  Headphones,
} from "lucide-react";
import ServiceCard from "../services/service-card";
import SectionHeader from "../common/SectionHeader";

export default function ServicesHome() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-6 py-24">

        <SectionHeader
          badge="Our Services"
          title="Empower Your Business With Our Comprehensive Technology & IT Solutions"
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            title="Cloud Computing Solutions"
            description="Scalable cloud migration, optimization and cloud-native architecture."
            icon={Cloud}
            href="/services"
            linkTitle="Learn More"
          />

          <ServiceCard
            title="Data Analytics & BI"
            description="Actionable insights using analytics & business intelligence tools."
            icon={BarChart3}
            href="/services"
            linkTitle="Learn More"
          />

          <ServiceCard
            title="Cybersecurity & Compliance"
            description="Protect your systems from threats and ensure regulatory compliance."
            icon={ShieldCheck}
            href="/services"
            linkTitle="Learn More"
          />

          <ServiceCard
            title="Software Development"
            description="Custom web, mobile and enterprise software development."
            icon={Code2}
            href="/services"
            linkTitle="Learn More"
          />

          <ServiceCard
            title="IT Consulting & Support"
            description="Expert IT consulting and ongoing technical support."
            icon={Headphones}
            href="/services"
            linkTitle="Learn More"
          />

          <ServiceCard
            title="Managed IT Services"
            description="Proactive monitoring, maintenance and IT management."
            icon={Headphones}
            href="/services"
            linkTitle="Learn More"
          />
        </div>

      </div>
    </section>
  );
}
