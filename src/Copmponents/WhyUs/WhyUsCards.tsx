import React from "react";
import { motion } from "framer-motion";

import { ArrowUpRight } from "lucide-react";

const advantages = [
  {
    title: "People First",
    description:
      "Great solutions are built by great people. We bring expertise, collaboration, and fresh perspectives together to create meaningful impact.",
    label: "COLLABORATION",
  },
  {
    title: "Engineering Excellence",
    description:
      "We combine technical knowledge with thoughtful engineering to deliver reliable, scalable, and future-ready solutions.",
    label: "OUR EXPERTISE",
  },
  {
    title: "Innovation Mindset",
    description:
      "We embrace emerging technologies and transform ideas into practical solutions that solve real-world challenges.",
    label: "INNOVATION",
  },
  {
    title: "Built on Trust",
    description:
      "Transparency, consistency, and accountability guide everything we do, from the first conversation to final delivery.",
    label: "OUR COMMITMENT",
  },
  {
    title: "Connected Systems",
    description:
      "We connect infrastructure, software, and intelligent technologies to create seamless digital ecosystems.",
    label: "INTEGRATION",
  },
  {
    title: "Future Ready",
    description:
      "Our approach focuses on building adaptable technology that grows alongside your business and evolving ambitions.",
    label: "SCALABILITY",
  },
];

const WhyUsCards: React.FC = () => {
  const marqueeItems = [...advantages, ...advantages];

  return (
    <div className="relative w-full overflow-hidden">

      {/* Side Fade */}
      <div className="absolute left-0 top-0 z-10 h-full w-16 md:w-28 bg-gradient-to-r from-[#0B0B0D] to-transparent pointer-events-none" />

      <div className="absolute right-0 top-0 z-10 h-full w-16 md:w-28 bg-gradient-to-l from-[#0B0B0D] to-transparent pointer-events-none" />

      <motion.div
        className="flex w-max gap-5 md:gap-6"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 40,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {marqueeItems.map((item, index) => (
          <motion.div
            key={`${item.title}-${index}`}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="
              group relative
              flex flex-col justify-between
              w-[285px] sm:w-[340px] md:w-[390px]
              min-h-[280px] md:min-h-[310px]
              p-7 md:p-9
              rounded-xl
              bg-[#FAFAFA]
              border border-neutral-200
              hover:border-violet-300
              hover:bg-white
              transition-colors duration-300
            "
          >
            {/* Top Label */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-violet-600 uppercase">
                {item.label}
              </span>

              <ArrowUpRight
                size={18}
                strokeWidth={1.5}
                className="
                  text-neutral-300
                  group-hover:text-violet-600
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                  transition-all duration-300
                "
              />
            </div>

            {/* Main Content */}
            <div className="mt-12">
              <h3 className="
                text-[25px] md:text-[29px]
                font-medium
                tracking-[-0.04em]
                leading-tight
                text-neutral-950
              ">
                {item.title}
              </h3>

              <p className="
                mt-5
                text-[13px] md:text-sm
                leading-[1.8]
                text-neutral-500
                max-w-[310px]
              ">
                {item.description}
              </p>
            </div>

            {/* Bottom */}
            <div className="mt-8 pt-5 border-t border-neutral-200 flex items-center justify-between">
              <span className="text-[10px] tracking-[0.2em] font-semibold text-neutral-400">
                WIDWORK
              </span>

              <span className="w-7 h-[1px] bg-neutral-300 group-hover:w-12 group-hover:bg-violet-500 transition-all duration-300" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default WhyUsCards;