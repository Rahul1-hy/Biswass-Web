"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-4xl px-6">
        {/* HEADING */}
        <h2 className="mb-10 text-2xl sm:text-3xl font-extrabold text-gray-900 text-center">
          Frequently Asked Questions 
        </h2>

        {/* ACCORDION */}
        <Accordion type="single" collapsible className="space-y-4">

          {/* FAQ 1 */}
          <AccordionItem value="item-1" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              Is BISWASS legally registered? What is your brand name and CIN number?
            </AccordionTrigger>
            <AccordionContent>
              Yes. <b>BISWASS</b> is the brand name, and the company is legally
              registered as <b>BISWASS IT SERVICES PRIVATE LIMITED</b> in India.
              <br />
              Our Corporate Identification Number (CIN) is{" "}
              <b>U62013DL2025PTC444236</b>.
            </AccordionContent>
          </AccordionItem>

          {/* FAQ 2 */}
          <AccordionItem value="item-2" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              What is your GST number?
            </AccordionTrigger>
            <AccordionContent>
              Our GST number is <b>07AANCB3369D1ZM</b>.
            </AccordionContent>
          </AccordionItem>

          {/* FAQ 3 */}
          <AccordionItem value="item-3" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              Where is your registered office located?
            </AccordionTrigger>
            <AccordionContent>
              Our registered office is located at:
              <br />
              Prop No-332, Basement Floor, Gali No-6, Mohan Park,
              West Guru Angad Nagar, Laxmi Nagar, Opp Radhu Palace,
              East Delhi – 110092, India.
            </AccordionContent>
          </AccordionItem>

          {/* FAQ 4 */}
          <AccordionItem value="item-4" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              How can clients contact your company?
            </AccordionTrigger>
            <AccordionContent>
              You can contact us via email at <b>info@biswass.com</b> or by phone
              at <b>+91 96259-01270</b>. More details are available on our website.
            </AccordionContent>
          </AccordionItem>

          {/* FAQ 5 */}
          <AccordionItem value="item-5" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              What types of IT products and services does BISWASS offer?
            </AccordionTrigger>
            <AccordionContent>
              We provide software development, cloud-hosted business platforms,
              system and network integration, application development,
              technical support, IT infrastructure services, and
              web-based technology solutions.
            </AccordionContent>
          </AccordionItem>

          {/* FAQ 6 */}
          <AccordionItem value="item-6" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              Do you provide software maintenance and support services?
            </AccordionTrigger>
            <AccordionContent>
              Yes, we provide comprehensive maintenance and support services,
              including issue resolution, updates, system monitoring,
              upgrades, and remote or on-site technical assistance.
            </AccordionContent>
          </AccordionItem>

          {/* FAQ 7 */}
          <AccordionItem value="item-7" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              Does BISWASS offer IT consultancy services?
            </AccordionTrigger>
            <AccordionContent>
              Yes, we offer IT consultancy services covering solution design,
              project planning, implementation, business transformation,
              and technical advisory for startups and growing businesses.
            </AccordionContent>
          </AccordionItem>

          {/* FAQ 8 */}
          <AccordionItem value="item-8" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              Do you develop and deliver customized software solutions?
            </AccordionTrigger>
            <AccordionContent>
              Yes, we design, develop, customize, deploy, and maintain software
              solutions tailored to specific business and industry requirements.
            </AccordionContent>
          </AccordionItem>

          {/* FAQ 9 */}
          <AccordionItem value="item-9" className="border rounded-lg px-4 bg-gray-50">
            <AccordionTrigger className="text-left text-[#0E38B1]">
              Do you work with clients outside India?
            </AccordionTrigger>
            <AccordionContent>
              Yes, we work with both domestic and international clients and
              support projects across multiple regions with scalable IT solutions.
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </div>
    </section>
  );
}
