import ServiceBanner from "@/components/selections/common/service-banner";
import WarningBanner from "@/components/selections/common/WarringBanner";
import CurrentOpenings from "@/components/selections/find-a-job/CurrentOpening";
import FresherFrom from "@/components/selections/find-a-job/FresherFrom";
import Career from "@/components/selections/CareerCta/Career";

export default function FindJob(){
    return(
        <>
        <WarningBanner/>
        <ServiceBanner
        title="Find Your Job at BISWASS"
        subtitle="Explore openings or submit your CV as a fresher."/>
        <CurrentOpenings/>
        <FresherFrom/>
        <Career/>
        </>
    )

}