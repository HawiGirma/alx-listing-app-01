import React, { useState } from "react";
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { PropertyProps } from "@/interfaces";
import Pill from "@/components/Pill";

const filterOptions = [
  "Top Villa",
  "Self Checkin",
  "Free Parking",
  "Pool",
  "Pet Friendly",
  "Fireplace",
  "Beachfront",
];

const HomePage: React.FC = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  // Toggle filter in activeFilters array
  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  // Filter properties by active filters (category)
  const filteredProperties = PROPERTYLISTINGSAMPLE.filter((property) =>
    activeFilters.length === 0
      ? true
      : activeFilters.every((filter) => property.category.includes(filter))
  );

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-72 md:h-96 rounded-lg mb-8"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="bg-black bg-opacity-50 h-full flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-2">
            Find your favorite place here!
          </h1>
          <p className="text-lg md:text-2xl max-w-2xl">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="mb-8 flex flex-wrap gap-3">
        {filterOptions.map((filter) => (
          <Pill
            key={filter}
            label={filter}
            active={activeFilters.includes(filter)}
            onClick={() => toggleFilter(filter)}
          />
        ))}
      </section>

      {/* Property Listings */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProperties.map((property: PropertyProps, idx) => (
          <div
            key={idx}
            className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition"
          >
            <img
              src={property.image}
              alt={property.name}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{property.name}</h3>
              <p className="text-indigo-600 font-bold">
                ${property.price} / night
              </p>
              <p className="text-yellow-500">⭐ {property.rating.toFixed(2)}</p>
              <p className="text-sm text-gray-600 mt-1">
                {property.address.city}, {property.address.state},{" "}
                {property.address.country}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;
