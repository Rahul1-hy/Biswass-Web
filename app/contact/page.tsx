import CompanyInformation from "@/components/selections/contact/CompanyInformation";
import ContactForm from "@/components/selections/contact/ContactFom";
import GoogleMap from "@/components/selections/contact/GoogleMap";
import PartnerCTA from "@/components/selections/services/PartnerCTA";


export default function ContactPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* LEFT */}
        <CompanyInformation/>

        {/* RIGHT */}
        <ContactForm />

      </div>
      
      <div>
        <GoogleMap />
        <PartnerCTA/>
      </div>
    
    </section>
  )
}
