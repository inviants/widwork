import React, { useRef } from "react";
import { useScroll } from "framer-motion";

import WhyUsHeading from "./WhyUsHeading";
import WhyUsCards from "./WhyUsCards";

const WhyUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative bg-[#0B0B0D] text-white overflow-hidden"
    >
      <div className="relative min-h-screen flex flex-col justify-center py-20 md:py-24">

        {/* Heading */}
        <WhyUsHeading progress={scrollYProgress} />

        {/* Cards */}
        <WhyUsCards />

      </div>
    </section>
  );
};

export default WhyUs;