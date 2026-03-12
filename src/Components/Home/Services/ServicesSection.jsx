import React from "react";
import ServiceCard from "./ServiceCard";
import { servicesData } from "./ServicesData";

const ServicesSection = () => {
  return (
    <section className="py-16 bg-base-200">

      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Services
          </h2>

          <p className="max-w-2xl mx-auto text-gray-500">
            Enjoy fast, reliable delivery with real-time tracking and zero hassle.
            From personal packages to business shipments, we deliver on time.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
            />
          ))}
        </div>

      </div>

    </section>
  );
};

export default ServicesSection;