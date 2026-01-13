import ServiceBanner from "@/components/selections/common/service-banner";
import UpdatesSection from "@/components/selections/news/UpdatesSection";


export default function News(){
    return(
        <>
        <ServiceBanner
        title="News & Updates"
        subtitle="Stay updated with the latest announcements, achievements, and events from BISWASS IT Services."/>
        <UpdatesSection/>
        </>
    )
}