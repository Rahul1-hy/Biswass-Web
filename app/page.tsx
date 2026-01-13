"use client"
import TestimonialsSection from "@/components/selections/about/TestimonialsSection";
import AboutStorySection from "@/components/selections/home/AboutStorySection";
import BlogSection from "@/components/selections/home/BlogSection";
import CaseStduy from "@/components/selections/home/CaseSudy";
import HomePage from "@/components/selections/home/HomePage";
import OurIndustry from "@/components/selections/home/OurIndustry";
import ServicesHome from "@/components/selections/home/ServicesHome";
import PartnerCTA from "@/components/selections/services/PartnerCTA";
import Vission from "@/components/selections/services/Vission";
import OfferCard from "@/components/selections/offerCard/heroOfferCard";
import ClientsMarquee from "@/components/selections/ClientsMarquee/ClientsMarquee1";
import HeroSlider from "@/components/selections/sliders/HeroSlider";
import FeatureStrip from "@/components/selections/features/FeatureStrip";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function Home() {
  return (
    <div >
      <main >
        <HeroSlider />
        
         <div className="mt-16">
          <OfferCard />
        </div>
         <div className="mt-20">
          <FeatureStrip />
        </div>
        <AboutStorySection/>
        <ServicesHome/>
        <OurIndustry/>
        <CaseStduy/>
        <TestimonialsSection/>
         <ClientsMarquee/>
        <BlogSection/>
         <div className="flex items-center justify-center pb-10">
  <Link href="/blog">
    <Button className="items-center justify-center">View all Blog</Button>
  </Link>
</div>
        <PartnerCTA/>
      </main>
    </div>
  );
}

