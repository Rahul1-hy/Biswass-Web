import ProductsPlatformsHero from "@/components/selections/Product/ProductHero"
import OurProducts from "@/components/selections/Product/OurProducts"
import PlatformSuite from "@/components/selections/Product/PlateFromSuite"
import WhoUsesPlatforms from "@/components/selections/Product/WhoUsePlatforms" 
import ExploreTechnologyCTA from "@/components/selections/Product/ExploreCta"
import ServiceBanner from "@/components/selections/common/service-banner"
import CTASection from "@/components/selections/common/CTASection"

const Product = () => {
  return (
    <>
    <ServiceBanner
            title=" Products & Platforms"
                      subtitle=" Driving future-ready technology through continuous exploration,
              creativity, and groundbreaking ideas."
                    />
    {/* <ProductsPlatformsHero/> */}
    <OurProducts/>
    <PlatformSuite/>
    <WhoUsesPlatforms/>
    <CTASection
  title="Explore Our Technology"
  description="Discover how BISWASS products and platforms empower modern businesses."
  primaryLabel="Contact Us"
  primaryHref="/contact"
/>

    </>
  )
}

export default Product