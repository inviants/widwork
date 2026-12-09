
import React from "react";

const HeroGallery: React.FC = () => {
  return (
   <div className="w-[92%] max-w-6xl mx-auto mt-16 sm:mt-20 md:mt-24 mb-0">
      <div className="grid grid-cols-12 gap-2 sm:gap-3 md:gap-6 items-stretch h-[160px] sm:h-[210px] md:h-[280px]">

        {/* Image 1 */}
        <div
          className="col-span-5 overflow-hidden rounded-sm group"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 100%, 60% 100%, 50% 80%, 40% 100%, 0 100%)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
            alt="Professional team collaboration"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />
        </div>

        {/* Image 2 */}
        <div className="col-span-2 overflow-hidden rounded-tl-[35px] sm:rounded-tl-[50px] group">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600"
            alt="Modern infrastructure"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />
        </div>

        {/* Image 3 */}
        <div className="col-span-5 overflow-hidden rounded-tr-[40px] sm:rounded-tr-[65px] rounded-sm group">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"
            alt="Modern workspace"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />
        </div>

      </div>
    </div>
  );
};

export default HeroGallery;
