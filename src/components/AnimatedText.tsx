import { useEffect, useRef, useState } from "react";

const AnimatedText = ({ children, delay = "0s" }: {children : React.ReactNode, delay : string}) => {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect(); // trigger only once
          }
        });
      },
      { threshold: 0.3 } // 30% in view
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      className={`opacity-0 ${
        isVisible ? `animate-[slideUp_0.8s_ease-out_forwards]` : ""
      }`}
      style={{ animationDelay: delay }}
    >
      {children}
    </p>
  );
};

export default AnimatedText;
