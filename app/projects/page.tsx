import CTASection from "@/components/selections/common/CTASection";
import ServiceBanner from "@/components/selections/common/service-banner";
import HowWeHandle from "@/components/selections/custom-procject/HowWeHandle";



export default function Projects(){
    return(
        <>
        <ServiceBanner
        title="Tailored Projects"
        subtitle="At BISWASS, we bring your unique project ideas to life with tailored solutions and expert guidance."/>
        <HowWeHandle/>
        <CTASection
                        title="Interested in a Custom Project?"
                        description="Reach out to us and let’s discuss your unique project requirements." 
                        primaryLabel="Contact us"
                        primaryHref="/contact"
                        />
                    
                    
         
        </>
    )
}