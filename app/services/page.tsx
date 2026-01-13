import PartnerCTA from "@/components/selections/services/PartnerCTA";
import ServiceBanner from "@/components/selections/common/service-banner";
import ServiceCard from "@/components/selections/services/service-card";
import ServicesSection from "@/components/selections/services/services-section";
import Vission from "@/components/selections/services/Vission";
import CTASection from "@/components/selections/common/CTASection";

export default function Services() {
  return (
    <>
      <ServiceBanner
        title="Our Services"
        subtitle="Secure, scalable & future-ready IT solutions"
      />
    
      {/* Page content */}
       <ServicesSection/>
       <Vission/>
       
       <PartnerCTA/>
    </>
  );
}
