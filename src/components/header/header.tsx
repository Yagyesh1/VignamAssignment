import { useEffect, useRef, useState } from "react";

const Header = () => {
     const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
    
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);
    
    return (
        <div className='fixed top-0 left-0 w-full  z-50 font-semibold px-7 py-2 select-none flex justify-between text-sm  items-center text-gray-700'>
            <div className='p-2 flex w-1/3 justify-between'>
                <ul className='flex gap-2 hover:text-gray-900'>
                    <li className='cursor-pointer'><span className="material-symbols-outlined ">flare</span></li>
                    <a href="#" className='cursor-pointer'>Forge</a>
                </ul>
                <ul className='hidden md:flex gap-2 hover:text-gray-900'>
                    <li className='cursor-pointer'></li>
                    <li className='cursor-pointer'>Canada, Montreal</li>
                 </ul>
            </div>
            <div className="flex md:w-1/2 justify-between">
                <ul className='hidden md:flex gap-2 hover:text-gray-900'>
                    <a href="#manufacture" className='underline hover:cursor-pointer'>Manufacture</a>
                    <a href="#about" className='underline hover:cursor-pointer'>Tool library</a>
                    <a href="" className='underline hover:cursor-pointer'>Get intouch</a>
                </ul>
                <ul className='hidden md:flex gap-2  hover:text-gray-900'>
                    <li className=' hover:cursor-pointer'>Eng /</li>
                    <li className='underline hover:cursor-pointer'> Fra</li>
                </ul>
            </div>
            <div className="md:hidden relative" ref={menuRef}>
              <span onClick={()=> setIsOpen(prev => !prev)} className="material-symbols-outlined text-3xl cursor-pointer">dehaze</span>
               {
                isOpen && (
                    <div className="absolute top-10 right-0 bg-white shadow-lg rounded-md w-48 border border-gray-200 z-50">
                       <ul className="flex flex-col gap-3 p-4 text-gray-800">
                         <li className="hover:underline cursor-pointer">Manufacture</li>
                         <li className="hover:underline cursor-pointer">Tool library</li>
                         <li className="hover:underline cursor-pointer">Get in touch</li>
                       </ul>
                    </div>
                )
               }
            </div>
        </div>
    );
}

export default Header;
