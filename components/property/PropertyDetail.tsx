import { PropertyProps } from "@/interfaces";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({
  property,
}) => {
  return (
    <div>
      {/* Title + rating */}
      <h1 className="text-3xl font-bold">{property.name}</h1>
      <div className="flex items-center space-x-2 mt-2 text-gray-600">
        <span className="text-yellow-500">★ {property.rating}</span>
        <span>
          {property.address.city}, {property.address.country}
        </span>
      </div>

      {/* Image gallery */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <img
          src={property.image}
          alt={property.name}
          className="col-span-2 w-full h-80 object-cover rounded-lg"
        />
        {property.gallery?.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Gallery ${idx}`}
            className="w-full h-40 object-cover rounded-lg"
          />
        ))}
      </div>

      {/* Description */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <p className="text-gray-700">{property.description}</p>
      </div>

      {/* Amenities */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">What this place offers</h2>
        <ul className="flex flex-wrap gap-2">
          {property.category.map((amenity, idx) => (
            <li
              key={idx}
              className="bg-gray-200 px-3 py-1 rounded-full text-sm"
            >
              {amenity}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PropertyDetail;
