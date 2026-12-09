import React from "react";
import {
  motion,
  useTransform,
  MotionValue,
} from "framer-motion";

interface WhyUsHeadingProps {
  progress: MotionValue<number>;
}

const headingText =
  "The right people, the right technology, and the right approach to move your business forward.";

const Character: React.FC<{
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}> = ({ char, progress, start, end }) => {

  const color = useTransform(
    progress,
    [start, end],
    ["#52525B", "#A78BFA"]
  );

  const opacity = useTransform(
    progress,
    [start, end],
    [0.6, 1]
  );

  return (
    <motion.span
      style={{ color, opacity }}
      className="inline-block whitespace-pre"
    >
      {char}
    </motion.span>
  );
};

const WhyUsHeading: React.FC<WhyUsHeadingProps> = ({ progress }) => {
  return (
    <div className="max-w-[1200px] mx-auto w-full px-5 md:px-10 mb-16 md:mb-20">

      {/* Label */}
      <div className="flex justify-center items-center gap-2 mb-8">

        <span className="w-5 h-[1px] bg-violet-500" />

        <span className="text-[10px] md:text-xs font-semibold tracking-[0.22em] text-neutral-400 uppercase">
          Why Widwork
        </span>

        <span className="w-5 h-[1px] bg-violet-500" />

      </div>

      {/* Scroll Reveal Heading */}
      <h2 className="text-center text-[32px] sm:text-4xl md:text-5xl lg:text-[61px] leading-[1.22] tracking-[-0.045em] font-medium max-w-5xl mx-auto">

        {headingText.split("").map((char, index) => {

          // Complete typing within first 30% of scroll
          const start = (index / headingText.length) * 0.28;
          const end = start + 0.008;

          return (
            <Character
              key={index}
              char={char}
              progress={progress}
              start={start}
              end={end}
            />
          );
        })}

      </h2>

      {/* Description */}
      <p className="text-center text-sm md:text-base text-neutral-400 mt-7 max-w-xl mx-auto leading-7">
        We bring expertise, engineering, and innovation together
        to build technology that makes a difference.
      </p>

    </div>
  );
};

export default WhyUsHeading;