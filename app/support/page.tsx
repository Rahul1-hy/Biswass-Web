import ServiceBanner from '@/components/selections/common/service-banner'
import React from 'react'
import SubmitQueryForm from './QueryFrom'

const CustomerSupport = () => {
  return (
    <div>
      <ServiceBanner
      title='Customer Support'
      subtitle='Facing any issues or need assistance? Fill the form below and our team will help you.'/>
      <SubmitQueryForm/>
    </div>
  )
}

export default CustomerSupport
