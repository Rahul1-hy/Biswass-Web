import React from 'react'
import LifeAtBiswass from '../life-at-biswass/page'
import CandidateFeedbackPage from '../candidate-feedback/page'
import ServiceBanner from '@/components/selections/common/service-banner'
import OurHirring from '@/components/selections/how-we-hire/OurHiring'  
import WhyJoin from '@/components/selections/how-we-hire/WhyJoin'
import CurrentOpenings from '@/components/selections/find-a-job/CurrentOpening'
import FresherFrom from '@/components/selections/find-a-job/FresherFrom'
import Subscribe from '@/components/selections/find-a-job/Subscribe'


const page = () => {
  return (
    <div>
      <LifeAtBiswass/>
      <ServiceBanner
            title='How We Hire'
            subtitle='Our hiring process is transparent, fair, and designed to find the right talent while keeping candidates informed and engaged.'/>
            <OurHirring/>
            <WhyJoin/>
            <ServiceBanner
                    title="Find Your Job at BISWASS"
                    subtitle="Explore openings or submit your CV as a fresher."/>
                    <CurrentOpenings/>
                    <FresherFrom/>
                    <Subscribe/>
                    <CandidateFeedbackPage/>
    </div>
  )
}

export default page