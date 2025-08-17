import React from 'react';
import { motion } from "framer-motion";
const BlueCard = () => {
    return (
        <motion.div
         initial={{ opacity: 0, y: 50 }} // start hidden, 50px lower
      whileInView={{ opacity: 1, y: 0 }} // slide up into place
      transition={{ duration: 0.6, delay : 0.6 }}
      viewport={{ once: true, amount: 0.2 }}
        className='bg-blue-800 w-full h-full rounded-md flex justify-center pt-5'>
            <div className=''>
                <p className='text-nowrap text-white text-4xl lg:text-5xl'>
                Drag & Drop 
            </p>
            <p className='text-nowrap text-white text-4xl lg:text-5xl'>
                Your 3D Design
            </p>
            </div>
            
        </motion.div>
    );
}

export default BlueCard;
