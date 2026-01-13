"use client";
import { Mail } from 'lucide-react';
import CTASection from "@/components/selections/common/CTASection";
import PillarsSection from "@/components/selections/common/PillarsSection";
import ServiceBanner from "@/components/selections/common/service-banner";
import WhyInvest from "@/components/selections/Investus/WhyInvest";
import Subscribe from '@/components/selections/common/Subscribe';
import Earnings from '@/components/selections/Investus/Earnings';

export default function Investors(){
    return(
        <div>
            <ServiceBanner
                title="Invest in BISWASS"
                subtitle="Join us on our journey to innovate, grow, and transform the tech landscape."
            />
            <WhyInvest/>
            <Earnings/>
            
        <Subscribe
  title="Subscribe for Investor Updates"
  subtitle="Get timely updates on our performance and strategic milestones."
  placeholder="enter your email"
  buttonLabel="Subscribe"
  successText="You are subscribed! 🎉"
/>
        </div>
    );
}

