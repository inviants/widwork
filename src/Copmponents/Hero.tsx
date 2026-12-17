import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroGallery from "./HeroGallery";

const words = [
  "Your Network",
  "Your Opportunity",
  "Your Earning",
];

const colors = [
  "#2563EB",
  "#0284C7",
  "#0D9488",
];

const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative isolate w-full overflow-hidden bg-white">

      {/* ANIMATED BLUE GRADIENT */}
      <div
        className="
          pointer-events-none
          absolute inset-x-0 top-0
          -z-10 h-[480px] overflow-hidden
          sm:h-[540px] md:h-[620px]
        "
        aria-hidden="true"
      >
        {/* Base gradient */}
        <div className="
          absolute inset-0
          bg-gradient-to-b
          from-[#EFF7FF]
          via-[#F7FBFF]
          to-white
        " />

        {/* Animated waves */}
        <div className="hero-wave hero-wave-one" />
        <div className="hero-wave hero-wave-two" />
        <div className="hero-wave hero-wave-three" />

        {/* Bottom fade */}
        <div className="
          absolute inset-x-0 bottom-0 h-40
          bg-gradient-to-b
          from-transparent to-white
        " />
      </div>

      {/* HERO CONTENT */}
      <div className="
        relative mx-auto flex w-full max-w-6xl
        flex-col items-center
        px-5 sm:px-6 md:px-8
        pt-6 sm:pt-8 md:pt-10
        text-center
      ">


        {/* HEADING */}
        <h1 className="
          text-[38px]
          sm:text-5xl
          md:text-6xl
          lg:text-7xl
          font-normal
          tracking-[-0.05em]
          leading-[1.13]
          text-[#111111]
        ">
          <span className="block">
            Empowering Your Income
          </span>

          <span className="
            mt-1 block
            min-h-[1.2em]
            overflow-hidden
          ">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeIndex}
                initial={{
                  opacity: 0,
                  y: 35,
                  filter: "blur(8px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  y: -35,
                  filter: "blur(8px)",
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{
                  color: colors[activeIndex],
                }}
              >
                {words[activeIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        {/* DESCRIPTION */}
        <p className="
          mx-auto mt-6 sm:mt-7
          max-w-2xl
          px-2
          text-sm sm:text-base md:text-lg
          font-light
          leading-[1.9]
          text-gray-500
        ">
          Connecting professionals, business opportunities and fulfilment
          partners across multiple industries.
        </p>

        {/* CTA BUTTONS */}
        <div className="
  mt-8 sm:mt-9
  flex w-full max-w-[270px]
  flex-col items-center gap-3
  sm:max-w-none sm:flex-row sm:justify-center
">

          {/* PRIMARY CTA */}
          <a
            href="/register"
            className="
      group flex w-full sm:w-auto
      items-center justify-center
      gap-4
      rounded-md
      bg-[#171717]
      px-6 py-4
      text-sm font-semibold
      text-white
      whitespace-nowrap
      transition-all duration-300
      hover:-translate-y-0.5
      hover:bg-blue-700
      hover:shadow-lg
    "
          >
            Become a Partner

            <span className="
      text-lg
      transition-transform duration-300
      group-hover:translate-x-1
    ">
              ↗
            </span>
          </a>

          {/* SECONDARY CTA */}
          <a
            href="/generatelead"
            className="
      group flex w-full sm:w-auto
      items-center justify-center
      gap-3
      rounded-md
      border border-blue-100
      bg-white/80
      px-6 py-4
      text-sm font-medium
      text-[#222222]
      whitespace-nowrap
      transition-all duration-300
      hover:border-blue-300
      hover:bg-blue-50
    "
          >
            Who Can Join Widwork?

            <span className="
      transition-transform duration-300
      group-hover:translate-x-1
    ">
              →
            </span>
          </a>

        </div>
      </div>

      {/* HERO GALLERY */}
      <div className="
        relative mt-12 sm:mt-14 md:mt-16
        w-full
      ">
        <HeroGallery />
      </div>

      {/* WAVE ANIMATION */}
      <style>{`
        .hero-wave {
          position: absolute;
          width: 85%;
          height: 340px;
          left: 50%;
          top: -130px;
          border-radius: 50%;
          filter: blur(65px);
          will-change: transform;
          transform: translateX(-50%);
        }

        .hero-wave-one {
          background: radial-gradient(
            ellipse at center,
            rgba(147, 197, 253, 0.48) 0%,
            rgba(191, 219, 254, 0.28) 45%,
            transparent 75%
          );
          animation: waveOne 13s ease-in-out infinite alternate;
        }

        .hero-wave-two {
          width: 75%;
          height: 300px;
          top: -70px;
          background: radial-gradient(
            ellipse at center,
            rgba(186, 230, 253, 0.52) 0%,
            rgba(219, 239, 255, 0.25) 50%,
            transparent 75%
          );
          animation: waveTwo 17s ease-in-out infinite alternate;
        }

        .hero-wave-three {
          width: 60%;
          height: 260px;
          top: -110px;
          background: radial-gradient(
            ellipse at center,
            rgba(191, 219, 254, 0.38) 0%,
            transparent 72%
          );
          animation: waveThree 20s ease-in-out infinite alternate;
        }

        @keyframes waveOne {
          0% {
            transform: translateX(-55%) translateY(0) scale(1);
          }
          50% {
            transform: translateX(-42%) translateY(35px) scale(1.12);
          }
          100% {
            transform: translateX(-50%) translateY(10px) scale(0.95);
          }
        }

        @keyframes waveTwo {
          0% {
            transform: translateX(-45%) translateY(20px) scale(1.1);
          }
          50% {
            transform: translateX(-55%) translateY(-15px) scale(0.95);
          }
          100% {
            transform: translateX(-40%) translateY(30px) scale(1.08);
          }
        }

        @keyframes waveThree {
          0% {
            transform: translateX(-50%) translateY(0) scale(0.9);
          }
          100% {
            transform: translateX(-35%) translateY(40px) scale(1.2);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-wave-one,
          .hero-wave-two,
          .hero-wave-three {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
};

export default Hero;