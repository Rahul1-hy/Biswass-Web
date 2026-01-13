"use client";

import ServiceCard from "./service-card";
import { services } from "./services-data";

export default function ServicesSection() {
  return (
    <section className="py-20 
     pt-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
