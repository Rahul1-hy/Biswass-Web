import ServiceBanner from "@/components/selections/common/service-banner";
import FeedbackFrom from "./FeedbackFrom";

export default function Feedback(){
    return(
        <>
        <ServiceBanner
        title="Customer Feedback"
        subtitle="Trusted for reliable service and clear communication."/>
        <FeedbackFrom/>
        </>
    )
}