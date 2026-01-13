import React from 'react'
import ServiceBanner from '@/components/selections/common/service-banner'
import AboutJourney from '@/components/selections/our-story/About-story'
import AboutMission from '@/components/selections/our-story/misssionVision'
import JourneyMoments from '@/components/selections/our-story/JourneyMoments'

const OurStory = () => {
  return (
    <>
    <ServiceBanner
            title="Our Story"
            subtitle="From a small vision to a trusted technology partner — the journey of BISWASS IT Services."
          />
    <AboutJourney/>
    <AboutMission/>
    <JourneyMoments/>
    </>
  )
}

export default OurStory