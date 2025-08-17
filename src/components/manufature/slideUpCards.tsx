import { motion } from "framer-motion";
interface Detail {
  label: string;
  value: string;
}

interface CardProps {
  title: string;
  details: Detail[];
  delay: number;
  image: string;
}
const SlideUpCards = ({ title, details, image, delay }: CardProps) => {
    return (
        <motion.div
        initial={{ opacity: 0, y: 50 }} // start hidden, 50px lower
      whileInView={{ opacity: 1, y: 0 }} // slide up into place
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, amount: 0.2 }} // only animate once
      
        >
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
        <img src={image} className="w-64 h-48 object-contain" />
      </div>
       <div>
         <span className="absolute top-1 left-1 h-1 w-1 bg-black rounded-full"></span>
         <span className="absolute left-2 bottom-1 h-1 w-1 bg-black rounded-full"></span>
         <span className="absolute top-1 right-1 h-1 w-1 bg-black rounded-full"></span>
         <span className="absolute right-1 bottom-1 h-1 w-1 bg-black rounded-full"></span>
       </div>
    </div>
        </motion.div>
    );
}

export default SlideUpCards;
