import IndustriesGrid from "@/components/selections/industries/IndustriesGrid";
import ExpertiseSection from "@/components/selections/industries/ExpertiesSection";
import IndustryCTA from "@/components/selections/industries/IndustryCTA";
import ServiceBanner from "@/components/selections/common/service-banner";
import CTASection from "@/components/selections/common/CTASection";

export default function Industries() {
  return (
    <>
     <ServiceBanner
                title="Industries We Serve"
                subtitle=" BISWASS delivers digital transformation and secure, scalable solutions
            across multiple industries"/>
      <IndustriesGrid />
      <ExpertiseSection/>
      <CTASection
  title="Need a solution for your industry?"
  description="We specialize in building custom, high-performance digital solutions tailored to your business."
  primaryLabel="Contact Us"
  primaryHref="/contact"
/>

      
    </>
  );
}
