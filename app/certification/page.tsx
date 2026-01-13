import ServiceBanner from "@/components/selections/common/service-banner";
import CertificationGrid from "@/components/selections/Certification/CertificationGrid";
import CertificationProcess from "@/components/selections/Certification/CertificationProcess";
import CertificteCTA from "@/components/selections/Certification/CertificteCTA";
import CTASection from "@/components/selections/common/CTASection";

import React from "react";

const Certification = () => {
  return (
    <div>
      <ServiceBanner
        title="Our Certifications"
        subtitle=" BISWASS is committed to global standards with verified, internationally recognized certifications."
      />

      <CertificationGrid />
      <CertificationProcess />
      <CTASection
        title="Want to Verify our Certifications?"
        description="For verification, audits, or partnership discussions, contact us anytime."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </div>
  );
};

export default Certification;
