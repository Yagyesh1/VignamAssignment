import Button from './button';
import image from '../assets/metal.png'
const Bottom = () => {
    return (
        <div className='mt-80 px-10'>
            <div className='font-semibold text-sm'>
                <div className='flex justify-center'><p>Upload your CAD file, and we'll take care</p></div>
                <div className='flex justify-center'><p>of machining shipping, finishing and shipping-accurate</p></div>
                <div className='flex justify-center'><p>parts delivered fast, no stress</p></div>
            </div>
            <div className='mt-4 flex justify-center md:justify-between items-center text-[12px] font-semibold'>
                <div className='hidden md:block'>
                     <div>12+ YEARS OF DELIVERING </div>
                     <div>PERFECT DETAILS</div>
                </div>
                <div>
                    <Button paddingX={5} text={"UPLAOD YOUR DESIGN"} image={image} isImage={true}/>
                </div>
                <div className='hidden md:block'>
                    <p>OVER 100,000 PARTS</p>
                    <p>MANUFATURED ANNUALLY</p>
                </div>
            </div>
        </div>
    );
}

export default Bottom;
