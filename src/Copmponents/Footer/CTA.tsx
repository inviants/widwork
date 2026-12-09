import React from "react";
import { ArrowUpRight } from "lucide-react";

const highlights = [
  {
    title: "People",
    description:
      "Collaboration that brings ideas and expertise together.",
  },
  {
    title: "Engineering",
    description:
      "Thoughtful engineering built around real challenges.",
  },
  {
    title: "Innovation",
    description:
      "Emerging technologies turned into practical solutions.",
  },
  {
    title: "Future Ready",
    description:
      "Scalable digital foundations for what's ahead.",
  },
];

const CTA: React.FC = () => {
  return (
    <section id="contact" className="w-full bg-transparent py-16 md:py-24">

      <div className="w-full px-5 md:px-10 lg:px-14 xl:px-20">

        <div className="
          grid grid-cols-1 lg:grid-cols-2
          w-full
          border-y border-neutral-200
        ">

          {/* LEFT CONTENT */}
          <div className="
            flex flex-col justify-between
            py-10 md:py-14 lg:py-16
            lg:pr-16 xl:pr-24
            min-h-[390px] lg:min-h-[440px]
            lg:border-r border-neutral-200
          ">

            <div>

              {/* Label */}
              <div className="inline-flex items-center gap-2 mb-9">

                <span className="w-6 h-px bg-violet-600" />

                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-violet-600">
                  Let's Connect
                </span>

              </div>

              {/* Heading */}
              <h2 className="
                text-[40px] sm:text-5xl md:text-6xl lg:text-[64px]
                leading-[1.08]
                tracking-[-0.055em]
                font-medium
                text-neutral-950
                max-w-2xl
              ">
                Building what's next,
                <span className="text-violet-600">
                  {" "}together.
                </span>
              </h2>

              {/* Description */}
              <p className="
                text-sm md:text-[15px]
                text-neutral-500
                leading-7
                mt-6
                max-w-lg
              ">
                Have a project in mind or looking to transform
                your business through technology? Let's bring
                your vision to life with the right expertise
                and engineering.
              </p>

            </div>

            {/* Contact Button */}
            <div className="mt-10">

              <a
                href="mailto:hello@widwork.com"
                className="
                  group inline-flex items-center gap-10
                  bg-neutral-950 text-white
                  px-6 py-4
                  text-xs font-medium
                  hover:bg-violet-600
                  transition-colors duration-300
                "
              >
                Contact Us

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  className="
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                    transition-transform duration-300
                  "
                />

              </a>

            </div>

          </div>


          {/* RIGHT INFORMATION GRID */}
          <div className="grid grid-cols-2 lg:pl-10 xl:pl-14">

            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`
                  group flex flex-col justify-center
                  py-10 px-5 sm:px-8 md:px-10
                  min-h-[175px] md:min-h-[220px]
                  ${index < 2 ? "border-b border-neutral-200" : ""}
                  ${index % 2 === 0 ? "border-r border-neutral-200" : ""}
                  ${index % 2 === 1 ? "pl-6 sm:pl-10" : ""}
                `}
              >

                <span className="
                  text-xl sm:text-2xl md:text-[30px]
                  font-medium
                  tracking-[-0.045em]
                  text-neutral-900
                  group-hover:text-violet-600
                  transition-colors duration-300
                ">
                  {item.title}
                </span>

                <p className="
                  text-xs md:text-sm
                  text-neutral-500
                  leading-6
                  mt-3
                  max-w-[250px]
                ">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>


        

      </div>

    </section>
  );
};

export default CTA;