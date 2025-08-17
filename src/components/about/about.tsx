import AnimatedText from '../AnimatedText';
import Left from './left';
import Right from './right';

const About = () => {
   
    return (
        <div className='md:flex justify-between mb-4 '>
             <Left/>
             <AnimatedText delay='0.6s' > 
                <Right
              image="https://imgs.search.brave.com/I4ys-5q6vtYfI3OcD5qKgyJtfQOp5vIxRWSGrk1cexo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA1Lzg0LzcwLzc2/LzM2MF9GXzU4NDcw/NzY1N192MU1lQnc1/ZUVwUlBhbW9oRjhp/eUlJZ2VPeGliZmFP/Zi5qcGc"
        name="Ayrton Senna"
        title="CEO & Senior Partner at Forge"
        description2='We operate high-performance CNC machines backed by in-house automation and a trusted network of suppliers. From one-off prototypes to small production runs, our system is built to deliver precise, high-quality parts with speed.'
        description1={`At Forge, we believe that getting custom CNC parts should be fast, reliable, and effortless. That’s why we built a fully streamlined platform that turns your CAD files into production-ready parts—delivered in as fast as one day. At Forge, we believe that getting custom CNC parts should be fast, reliable, and effortless. That’s why we built a fully streamlined platform that turns your CAD files into production-ready parts—delivered in as fast as one day. At Forge, we believe that getting custom CNC parts should be fast, reliable, and effortless. That’s why we built a fully streamlined platform that turns your CAD files into production-ready parts—delivered in as fast as one day.`}
        footer="Every detail matters — We craft each part with care, accuracy, and a finish that feels just right "
              />
             </AnimatedText>
        </div>
    );
}

export default About;
