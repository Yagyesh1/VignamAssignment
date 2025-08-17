import AnimatedText from "../AnimatedText";
import '../../index.css'
import Button from "../button";
import HoverImageSwitcher from "../HomeImageSwitcher";
const Left = () => {
  return (
    <div className="flex flex-col gap-0 md:gap-10">
      <div className="px-5">
        <div className="w-fit relative">
          <span className="absolute top-[30.5px] left-2 h-1 w-1 rounded-full bg-white"></span>
          <div className="pt-4">
            <Button paddingX={5} text={"About"} image={""} isImage={false} />
          </div>
          <span className="absolute right-2 bottom-[13.5px] h-1 w-1 rounded-full bg-white"></span>
        </div>

        <div className="text-nowrap md:text-6xl text-5xl mt-8 space-y-2">
          <AnimatedText delay="0.1s">Revolutionizing</AnimatedText>
          <AnimatedText delay="0.3s">Manufacturing with</AnimatedText>
          <AnimatedText delay="0.5s">Speed and Precision</AnimatedText>
        </div>
      </div>

      <div>
        <HoverImageSwitcher />
      </div>
    </div>
  );
};
export default Left