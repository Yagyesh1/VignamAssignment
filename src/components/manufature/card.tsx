import React from "react";

interface Detail {
  label: string;
  value: string;
}

interface ComponentCardProps {
  title: string;
  details: Detail[];
  image: string;
}

const Card: React.FC<ComponentCardProps> = ({ title, details, image }) => {
  return (
    <div className="relative bg-gray-300 rounded-sm shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className=" text-gray-500 text-2xl">
→        </span>
      </div>

      {/* Details */}
      <ul className="space-y-1 text-sm text-black font-semibold flex-1">
        {details.map((detail, index) => (
          <li key={index}>
            <span className="font-medium text-gray-500">{detail.label}: </span>
            {detail.value}
          </li>
        ))}
      </ul>

      {/* Image */}
      <div className="flex justify-center mt-6">
        <img src={image} alt={title} className="w-64 h-48 object-contain" />
      </div>
       <div>
         <span className="absolute top-1 left-1 h-1 w-1 bg-black rounded-full"></span>
         <span className="absolute left-2 bottom-1 h-1 w-1 bg-black rounded-full"></span>
         <span className="absolute top-1 right-1 h-1 w-1 bg-black rounded-full"></span>
         <span className="absolute right-1 bottom-1 h-1 w-1 bg-black rounded-full"></span>
       </div>
    </div>
  );
};

export default Card;
