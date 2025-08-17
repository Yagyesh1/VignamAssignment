import Button from '../button';
import BlueCard from './BlueCard';
import Card from './card';
import SlideUpCards from './slideUpCards';
const Manufacture = () => {
    const components = [
    {
      title: "Spherical Joint",
      details: [
        { label: "Material", value: "Steel, Stainless Steel" },
        { label: "Load Capacity", value: "Up to 10,000 N" },
        { label: "Thread", value: "M8 to M30" },
        { label: "Bearing Type", value: "Ball or Plain" },
      ],
      image: "/public/image-removebg-preview.png",
    },
    {
      title: "Mounting Plate",
      details: [
        { label: "Material", value: "Steel, Aluminum" },
        { label: "Hole Diameter", value: "6 mm to 12 mm" },
        { label: "Vibration Damping", value: "Rubber Inserts" },
        { label: "Mounting Style", value: "Horizontal, Vertical" },
      ],
      image: "/public/image-removebg-preview.png",
    },
    {
      title: "Multi-Pin Enclosure",
      details: [
        { label: "Material", value: "Plastic, Metal" },
        { label: "Pin Count", value: "2 to 50+ Pins" },
        { label: "Waterproof Rating", value: "IP65/IP67" },
        { label: "Locking", value: "Screw or Clip" },
      ],
      image: "/public/image-removebg-preview.png",
    },
  ];
    return (
        <div className='relative'>
            <div className='flex justify-center mt-6'>
                <div className='w-fit relative'>
                <span className='absolute  top-[14px] left-2  h-1 w-1 rounded-full bg-white'></span>
               <Button text={"Manufacture"} isImage={false} image={""} paddingX={5}/>
                <span className='absolute  top-[14px] right-2  h-1 w-1 rounded-full bg-white'></span>
                 </div>
            </div>
            <div className='flex justify-center text-6xl p-5'>
                <div>
                    <p>The Most Popular</p>
                    <p>Details We Produce</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-6 pt-10">
             {components.map((comp, idx) => (
             <Card key={idx} {...comp} />
             ))}
            </div>
            <div className='hidden w-full absolute bottom-0 lg:grid grid-cols-1 md:grid-cols-3 justify-between gap-2 p-6 '>
                <SlideUpCards title={"Mounting Plate"} details={[
        { label: "Material", value: "Steel, Stainless Steel" },
        { label: "Load Capacity", value: "Up to 10,000 N" },
        { label: "Thread", value: "M8 to M30" },
        { label: "Bearing Type", value: "Ball or Plain" },
      ]}  delay={0.3} image={"/public/image-removebg-preview.png"}/>
                <SlideUpCards title={"Mounting Plate"} details={[
        { label: "Material", value: "Steel, Stainless Steel" },
        { label: "Load Capacity", value: "Up to 10,000 N" },
        { label: "Thread", value: "M8 to M30" },
        { label: "Bearing Type", value: "Ball or Plain" },
      ]}  delay={0.6} image={"/public/image-removebg-preview.png"}/>
        <BlueCard/>
            </div>
        </div>
    );
}

export default Manufacture;
