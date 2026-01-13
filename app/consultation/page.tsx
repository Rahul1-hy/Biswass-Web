import PillarsSection from "@/components/selections/common/PillarsSection";
import ServiceBanner from "@/components/selections/common/service-banner";
import BookConsultationForm from "@/components/selections/consultation/BookConsulFrom";
import ConsultationPillar from "@/components/selections/consultation/ConsultationPillar";


export default function Consultation(){
    return(
        <>
        <ServiceBanner 
        title="Expert Consultation"
        subtitle="Schedule a consultation with our experts. Share your details and topic, and we will get back to you promptly."
        />
        <ConsultationPillar/>
        <BookConsultationForm/>
       </>
    )
}