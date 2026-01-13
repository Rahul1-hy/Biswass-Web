
import ServiceBanner from "@/components/selections/common/service-banner";

import WarningBanner from "@/components/selections/common/WarringBanner";
import HowWeWork from "@/components/selections/life-at-biswas/HowWeWork";
import PillarsSectionProps from "@/components/selections/life-at-biswas/Pillarsection";
import Career from "@/components/selections/CareerCta/Career";
export default function LifeAtBiswass(){
    return(
        <>
        <WarningBanner/>
      <ServiceBanner
      title="Life at BISWASS"
      subtitle="At BISWASS, every individual has the chance to contribute, learn, and grow."
      ></ServiceBanner>
      <PillarsSectionProps/>
      <HowWeWork/>
      <Career/>
        </>
    )
}