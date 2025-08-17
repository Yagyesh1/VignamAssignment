import React from "react";

interface ProfileCardProps {
  image: string;
  name: string;
  title: string;
  description1: string;
  description2: string;
  footer: string;
}

const Right: React.FC<ProfileCardProps> = ({
  image,
  name,
  title,
  description1,
  description2,
  footer,
}) => {
  return (
    <div className="md:mb-6  md:mr-10 md:w-96 md:mt-16 mx-auto bg-white rounded-xl shadow-md p-6 space-y-4 flex md:flex-col justify-between">
      {/* Header with Image + Name */}
      <div className="flex flex-col gap-2 font-semibold">
        <div className="flex items-center space-x-4">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-md object-cover"
        />
        <div className="">
          <h2 className="font-semibold text-md">{name}</h2>
          <p className="text-gray-400 text-sm">{title}</p>
        </div>
      </div>
        <div className="">
            <p className="text-gray-700 text-sm leading-relaxed mt-4">{description1}</p>
        <p className="text-gray-700 text-sm leading-relaxed">{description2}</p>
        </div>
      
      </div>
      {/* Footer */}
      <div>
        <p className="hidden md:block font-bold text-[11px] uppercase tracking-wide ">
        {footer}
      </p>
      </div>
    </div>
  );
};

export default Right;
