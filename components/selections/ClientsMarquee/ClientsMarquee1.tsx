"use client";

import Image from "next/image";

const logos = [
  "/ClientsMarqueeLogo/logo1.png",
  "/ClientsMarqueeLogo/logo2.png",
  "/ClientsMarqueeLogo/logo3.png",
  "/ClientsMarqueeLogo/logo4.png",
  "/ClientsMarqueeLogo/logo5.png",
  "/ClientsMarqueeLogo/logo6.png",
  "/ClientsMarqueeLogo/logo7.png",
  "/ClientsMarqueeLogo/logo9.png",
  "/ClientsMarqueeLogo/logo10.png",
  "/ClientsMarqueeLogo/logo11.png",
  "/ClientsMarqueeLogo/logo12.png",
  "/ClientsMarqueeLogo/logo13.png",
  "/ClientsMarqueeLogo/logo14.png",
  "/ClientsMarqueeLogo/logo15.png",
];

export default function ClientsMarquee() {
  return (
    <section className="relative overflow-hidden bg-white py-10 max-w-7xl mx-auto">
      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-marquee gap-16 justify-center">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="relative flex h-20 w-40 items-center justify-center"
            >
              <Image
                src={logo}
                alt="Client Logo"
                fill
                className="object-contain grayscale opacity-70 transition hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
