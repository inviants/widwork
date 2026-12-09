import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroGallery from "./HeroGallery";

const words = [
  "For a Better Tomorrow",
  "For a Smarter Future",
  "Through Innovation",
  "Through Excellence",
  "For Lasting Impact",
  "For Sustainable Growth",
  "Across Industries",
  "With Smart Solutions",
  "With Advanced Technology",
  "For a Connected World",
  "For Future Generations",
  "Beyond Boundaries",
  "Through Engineering",
  "For Global Progress",
  "With Precision",
  "For a Stronger Future",
  "For Modern Industries",
  "With Purpose",
  "For Sustainable Development",
  "Through Smart Engineering",
  "For a Resilient World",
  "With Innovation",
  "For Industrial Growth",
  "For a Better World",
  "With Excellence",
];

const colors = [
  "#2563EB",
  "#0D9488",
  "#7C3AED",
  "#111111",
  "#D97706",
  "#059669",
  "#475569",
];

const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(
    words.indexOf("Through Excellence")
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
   <section className="w-full bg-white overflow-hidden flex flex-col items-center">

      {/* Hero Content */}
   <div className="w-full max-w-5xl mx-auto px-5 pt-2 md:pt-3 text-center">

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.1] text-[#111111]">

          {/* Static Heading */}
          <span className="block">
            Empowering Infrastructure
          </span>

          {/* Animated Heading */}
          <span className="block mt-1 min-h-[1.15em] overflow-hidden">

            <AnimatePresence mode="wait">
              <motion.span
                key={activeIndex}
                initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -35, filter: "blur(8px)" }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{
                  color: colors[activeIndex % colors.length],
                }}
              >
                {words[activeIndex]}
              </motion.span>
            </AnimatePresence>

          </span>
        </h1>

     <p className="mt-6 md:mt-7 text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-2xl mx-auto">
  Building smarter solutions through innovation, engineering excellence,
  and a commitment to a better tomorrow.
</p>

        {/* CTA */}
       {/* CTA Buttons */}
<div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">

  {/* Explore Services */}
  <a
    href="#services"
    className="inline-flex items-center justify-center gap-3 px-6 py-3
    bg-[#e5e5e5] hover:bg-black hover:text-white
    text-[#222222] rounded-md text-sm md:text-base
    font-medium transition-all duration-300 group"
  >
    Explore Services
    <span className="transition-transform duration-300 group-hover:translate-y-1">
      ↓
    </span>
  </a>

  {/* Enquiry Button */}
  <a
    href="/generatelead"
    className="inline-flex items-center justify-center gap-3 px-6 py-3
    border border-gray-300 hover:border-black
    hover:bg-black hover:text-white
    text-[#222222] rounded-md text-sm md:text-base
    font-medium transition-all duration-300 group"
  >
    How it works
    <span className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  </a>

</div>

      </div>

      {/* Image Gallery */}
      <HeroGallery />

    </section>
  );
};

export default Hero;