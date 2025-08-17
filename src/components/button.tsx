
const Button = ({text, isImage, image,  paddingX} : {text: string, isImage : boolean, image: string, paddingX: number}) => {
    return (
        <div className={`w-full flex h-8 px-${paddingX} items-center gap-5 text-[10px] bg-blue-700  rounded-md`}>
            <p className='text-white'>{text}</p>
            {isImage && (<div>
                <img className='w-7' src={isImage ? image: ""} alt="" />
            </div>)}
        </div>
    );
}

export default Button;
