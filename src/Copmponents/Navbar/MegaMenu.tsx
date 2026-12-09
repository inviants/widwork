import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface MegaMenuCategory {
  name: string;
  title: string;
  items: {
    name: string;
    description: string;
    href: string;
  }[];
}

interface MegaMenuProps {
  label: string;
  categories: MegaMenuCategory[];
  exploreText: string;
  exploreHref: string;
}

const MegaMenu: React.FC<MegaMenuProps> = ({
  label,
  categories,
  exploreText,
  exploreHref,
}) => {
  const [activeCategory, setActiveCategory] = useState(0);

  const active = categories[activeCategory];

  return (
   <div className="absolute top-full left-1/2 -translate-x-1/2 w-screen z-50">

      <div className="w-full bg-white border-t border-gray-100 shadow-lg">

        <div className="max-w-6xl mx-auto px-8 py-8">

          {/* Categories */}
          <div className="flex items-center gap-8 border-b border-gray-100 pb-4">

            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mr-3">
              {label}
            </span>

            {categories.map((category, index) => (
              <button
                key={category.name}
                onMouseEnter={() => setActiveCategory(index)}
                onClick={() => setActiveCategory(index)}
                className={`text-[13px] font-medium transition-colors ${
                  activeCategory === index
                    ? "text-black"
                    : "text-gray-400 hover:text-black"
                }`}
              >
                {category.name}
              </button>
            ))}

          </div>

          {/* Content */}
          <div className="py-7">

            <h3 className="text-xl font-medium text-[#171717] mb-6">
              {active.title}
            </h3>

            <div
              key={activeCategory}
              className="grid grid-cols-3 gap-x-10 gap-y-6 animate-[fadeIn_0.3s_ease]"
            >
              {active.items.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="group block"
                >
                  <h4 className="text-[13px] font-medium text-gray-700 group-hover:text-black transition-colors">
                    {item.name}
                  </h4>

                  <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </a>
              ))}
            </div>

          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 pt-5">

            <a
              href={exploreHref}
              className="inline-flex items-center gap-2 text-[12px] font-semibold text-gray-700 hover:text-black transition-colors"
            >
              {exploreText}
              <ArrowUpRight size={14} />
            </a>

          </div>

        </div>

      </div>
    </div>
  );
};

export default MegaMenu;