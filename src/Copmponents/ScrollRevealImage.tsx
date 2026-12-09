
import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

const ScrollRevealImage: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Small circle to full image
  const scale = useTransform(
    scrollYProgress,
    [0.08, 0.58],
    [0.055, 1]
  );

  // Shape transformation
  const borderRadius = useTransform(
    scrollYProgress,
    [0.08, 0.58],
    ["50%", "8px"]
  );

  // Image zoom
  const imageScale = useTransform(
    scrollYProgress,
    [0.08, 0.58],
    [1.2, 1]
  );

  // Bottom notch
  const notchScale = useTransform(
    scrollYProgress,
    [0.35, 0.62],
    [0, 1]
  );

  return (
    <section
      ref={sectionRef}
      className="scroll-section"
    >
      <div className="sticky-container">

        <motion.div
          className="image-frame"
          style={{
            scale,
            borderRadius,
          }}
        >
          <motion.img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=90&auto=format&fit=crop"
            alt="Team collaboration"
            className="reveal-image"
            style={{
              scale: imageScale,
            }}
          />

          <motion.div
            className="image-notch"
            style={{
              scale: notchScale,
            }}
          />
        </motion.div>

      </div>

      <style>{`
        .scroll-section {
          position: relative;
          width: 100%;
          height: 180vh;
        }

        .sticky-container {
          position: sticky;
          top: 0;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .image-frame {
          position: relative;
          width: min(94vw, 980px);
          height: min(58vw, 560px);
          max-height: 70vh;
          flex-shrink: 0;
          overflow: hidden;
          background: #eee;
          will-change: transform, border-radius;
        }

        .reveal-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
          will-change: transform;
        }

        .image-notch {
          position: absolute;
          z-index: 2;
          left: 50%;
          bottom: -1px;
          width: clamp(64px, 12vw, 112px);
          height: clamp(32px, 6vw, 58px);
          background: white;
          clip-path: polygon(
            50% 0,
            100% 100%,
            0 100%
          );
          transform-origin: bottom center;
          pointer-events: none;
        }

        @media (max-width: 640px) {
          .image-frame {
            width: 94vw;
            height: 65vw;
          }
        }
      `}</style>
    </section>
  );
};

export default ScrollRevealImage;
