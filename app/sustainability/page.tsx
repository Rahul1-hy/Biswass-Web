import ServiceBanner from "@/components/selections/common/service-banner";
import SusProject from "@/components/selections/sustainabilty/SusProject";
import SusPillar from "@/components/selections/sustainabilty/SusPillar";
import SusCTA from "@/components/selections/sustainabilty/SusCTA";
import CTASection from "@/components/selections/common/CTASection";

export default function Sustainability() {
  return (
    <>
      <ServiceBanner
        title="Sustainability at BISWASS"
        subtitle="Committed to creating a better world through responsible technology, ethical practices, and community engagement"
      />
      <SusPillar />
      <SusProject/>
      <CTASection
  title="Join Us in Making a Difference"
  description="We are always looking for partners, clients, and professionals who share our vision for sustainable technology."
  primaryLabel="Learn More"
  primaryHref="/who-we-are"
 
/>


    </>
  );
}
