import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import PaymentAccept from "@/components/selections/payment-accept-logo/payment-accept-logo";

import {
  Linkedin,
  X,
  Youtube,
  Instagram,
  Facebook,
  Phone,
  Mail,
  Globe,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* TOP GRID */}
        <div className="grid gap-15 sm:grid-cols-2 md:grid-cols-4">
          {/* BRAND */}
          <div className="mb-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/biswass-logo.svg" // logo path (public folder)
                alt="BISWASS IT Services"
                width={160}
                height={50}
                className="object-contain"
                priority
              />
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed py-10">
              BISWASS IT Services provides AI-powered IT solutions helping
              businesses scale securely and globally with innovation.
            </p>

            {/* SOCIAL */}
            <div className="mt-4 flex gap-2 ">
              <Button size="icon" variant="outline" asChild >
                <Link href="https://linkedin.com" target="_blank">
                  <Linkedin size={16} />
                </Link>
              </Button>

              <Button size="icon" variant="outline" asChild>
                <Link href="https://twitter.com" target="_blank">
                  <X size={16} />
                </Link>
              </Button>

              <Button size="icon" variant="outline" asChild>
                <Link href="https://youtube.com" target="_blank">
                  <Youtube size={16} />
                </Link>
              </Button>

              <Button size="icon" variant="outline" asChild>
                <Link href="https://instagram.com" target="_blank">
                  <Instagram size={16} />
                </Link>
              </Button>
              <Button size="icon" variant="outline" asChild>
                <Link href="https://facebook.com" target="_blank">
                  <Facebook size={16} />
                </Link>
              </Button>
            </div>
          </div>

          {/* WE OFFER */}
          <div>
            {/* <h4 className="mb-4 font-semibold">We Offer</h4> */}
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#0E38B1]"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="hover:text-[#0E38B1]"
                >
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="hover:text-[#0E38B1]">
                  Expert Consultation
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#0E38B1]">
                  Tailored Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/products-platfroms"
                  className="hover:text-[#0E38B1]"
                >
                  Products & Platforms
                </Link>
              </li>
              <li>
                <Link
                  href="/research-innovation"
                  className="hover:text-[#0E38B1]"
                >
                  Research & Innovation
                </Link>
              </li>
            </ul>
          </div>

          {/* USEFUL LINKS */}
          <div>
            {/* <h4 className="mb-4 font-semibold">Useful Links</h4> */}
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/faq" className="hover:text-[#0E38B1]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/who-we-are/"
                  className="hover:text-[#0E38B1]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/investors" className="hover:text-[#0E38B1]">
                  Investors
                </Link>
              </li>
              <li>
                <Link href="/feedback" className="hover:text-[#0E38B1]">
                  Customer Feedback
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-[#0E38B1]">
                  Raise a Ticket
                </Link>
              </li>
              <li>
                <Link href="/partner" className="hover:text-[#0E38B1]">
                  Partner With BISWASS
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            {/* <h4 className="mb-4 font-semibold">Contact Us</h4> */}
            <ul className="space-y-2 text-sm text-muted-foreground">
              {/* <li>
                <Link href="/login" className="hover:text-[#0E38B1]">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-[#0E38B1]">
                  SignUp
                </Link>
              </li> */}
              <li>
                <Link href="/login" className="hover:text-[#0E38B1]">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/payment" className="hover:text-[#0E38B1]">
                  Make Payment
                </Link>
              </li>
              <li>
                <Link href="/products-deals" className="hover:text-[#0E38B1]">
                  Products & Deals
                </Link>
              </li>
              
              
            </ul>
          </div>
        </div>
          <>
          <PaymentAccept/>
          </>
        <Separator className="my-8" />

        {/* BOTTOM */}
        <div className="flex flex-col gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
  <p>
  <strong>© {new Date().getFullYear()}{" "}
  Biswass IT Services Private Limited. All Rights Reserved.</strong>
</p>


  <div className="flex flex-wrap items-center gap-1">
    <Link href="/site-map" className="hover:text-[#0E38B1]">
      Site Map
    </Link>
    <span>|</span>

    <Link href="/disclaimer" className="hover:text-[#0E38B1]">
      Disclaimer
    </Link>
    <span>|</span>

    <Link href="/cookie-policy" className="hover:text-[#0E38B1]">
      Cookie Policy
    </Link>
    <span>|</span>

    <Link href="/security-policy" className="hover:text-[#0E38B1]">
      Security Policy
    </Link>
    <span>|</span>

    <Link href="/AUP" className="hover:text-[#0E38B1]">
      AUP
    </Link>
    <span>|</span>

    <Link href="/refund-policy" className="hover:text-[#0E38B1]">
      Refund Policy
    </Link>
    <span>|</span>

    <Link href="/privacy-policy" className="hover:text-[#0E38B1]">
      Privacy Policy
    </Link>
    <span>|</span>

    <Link href="/terms-condtion" className="hover:text-[#0E38B1]">
      Terms & Conditions
    </Link>
  </div>
</div>

      </div>
    </footer>
  );
}
