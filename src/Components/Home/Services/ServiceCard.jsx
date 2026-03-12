
import React from "react";

const ServiceCard = ({ service }) => {
  const Icon = service.icon;

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition duration-300 border">
      <div className="card-body items-center text-center">
        
        {/* Icon */}
        <div className="text-primary text-4xl mb-3">
          <Icon />
        </div>

        {/* Title */}
        <h3 className="card-title text-lg font-semibold">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500">
          {service.description}
        </p>

      </div>
    </div>
  );
};

export default ServiceCard;