import { useState } from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import AnimatedText from "./AnimatedText";

const menuItems = [
  { id: 1, label: "Custom Brackets", img: img1 },
  { id: 2, label: "Steel Adapters", img: img2 },
  { id: 3, label: "Motor Mounts", img: img3 },
  { id: 4, label: "Enclosures", img: img4 },
];

const HoverImageSwitcher = () => {
  // default first image visible
  const [active, setActive] = useState<number>(menuItems[0].id);

  return (
    <div className="p-5 relative flex flex-col">
      {/* Menu */}
      {menuItems.map((item, index) => (
        <div key={item.id}>
          {index !== 0 && <hr className="text-gray-400" />}
          <div
            className="group hover:cursor-pointer flex justify-between font-semibold text-sm transition-colors duration-300"
            onMouseEnter={() => setActive(item.id)} // update image
          >
            <div className="flex items-center group-hover:text-blue-600">
              {/* Number changes to arrow on hover */}
              <span className="w-6 inline-block transition-all duration-800 group-hover:opacity-0">
                {String(item.id).padStart(2, "0")}
              </span>
              <span className="w-6 inline-block absolute transition-all duration-300 opacity-0 group-hover:opacity-100">
                →
              </span>

              {/* Label turns blue only on hover */}
                 <AnimatedText delay="0.5s"> {item.label}</AnimatedText>

              <span className="px-3 transition-colors duration-300 ">
               
              </span>
            </div>
            <div>
              <span className="material-symbols-outlined">data_object</span>
            </div>
          </div>
        </div>
      ))}
      <hr className="text-gray-400" />

      {/* Image container */}
      <div className="relative w-full h-48 mt-4 overflow-hidden">
        {menuItems.map((item) => (
          <img
            key={item.id}
            src={item.img}
            alt={item.label}
            className={`rounded-md absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ${
              active === item.id ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HoverImageSwitcher;
