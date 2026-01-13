"use client";

import Career from "@/components/selections/CareerCta/Career";
import ServiceBanner from '@/components/selections/common/service-banner';
import WarningBanner from '@/components/selections/common/WarringBanner';
import OurHirring from '@/components/selections/how-we-hire/OurHiring';
import WhyJoin from '@/components/selections/how-we-hire/WhyJoin';


export default function Hire() {
    return (
      <>
      <WarningBanner/>
      <ServiceBanner
      title='How We Hire'
      subtitle='Our hiring process is transparent, fair, and designed to find the right talent while keeping candidates informed and engaged.'/>
      <OurHirring/>
      <WhyJoin/>
      <Career/>
  </>
      
    )
}
