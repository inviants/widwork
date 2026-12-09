import React from "react";
import { motion } from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Network,
  Cloud,
  Cpu,
  ShieldCheck,
  Target,
} from "lucide-react";

const opportunities = [
  {
    title: "Software Engineering",
    description:
      "Build meaningful digital products, scalable applications, and technology that solves real-world problems.",
    icon: Code2,
    tags: ["Development", "Engineering"],
  },
  {
    title: "IT Infrastructure",
    description:
      "Work with modern infrastructure, networking, systems, and technologies powering connected businesses.",
    icon: Network,
    tags: ["Infrastructure", "Networking"],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Explore cloud architecture, automation, deployment systems, and scalable digital environments.",
    icon: Cloud,
    tags: ["Cloud", "DevOps"],
  },
  {
    title: "AI & Automation",
    description:
      "Experiment with intelligent systems and build automation that makes technology work smarter.",
    icon: Cpu,
    tags: ["Artificial Intelligence", "Automation"],
  },
  {
    title: "Cybersecurity",
    description:
      "Help create secure digital environments through modern security practices and engineering.",
    icon: ShieldCheck,
    tags: ["Security", "Technology"],
  },
  {
    title: "Business & Strategy",
    description:
      "Connect ideas, people, and technology to identify opportunities and create business impact.",
    icon: Target,
    tags: ["Strategy", "Business"],
  },
];

const Careers: React.FC = () => {
  return (
    <main className="w-full bg-white text-neutral-950 overflow-hidden">

      {/* ================= HERO ================= */}

      <section className="relative w-full pt-10 sm:pt-12 md:pt-16 pb-16 md:pb-20">

        <div className="w-full px-5 md:px-10 lg:px-14 xl:px-20">

          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-5xl"
          >

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6 md:mb-8">

              <span className="w-7 h-px bg-violet-600" />

              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-violet-600">
                Careers at Widwork
              </span>

            </div>

            {/* Main Heading */}
            <h1 className="
              text-[44px]
              sm:text-6xl
              md:text-7xl
              lg:text-[100px]
              leading-[0.98]
              tracking-[-0.065em]
              font-medium
              max-w-6xl
            ">
              Do work that
              <br />

              <span className="text-violet-600">
                moves things
              </span>{" "}
              forward.
            </h1>

            {/* Description and Link */}
            <div className="
              mt-8 md:mt-10
              flex flex-col md:flex-row
              md:items-end justify-between
              gap-7 md:gap-8
            ">

              <p className="
                text-sm md:text-base
                leading-7 text-neutral-500
                max-w-lg
              ">
                At Widwork, we bring people and technology together
                to solve meaningful challenges. Explore opportunities
                to learn, contribute, and build what's next.
              </p>

              <a
                href="#opportunities"
                className="
                  group inline-flex items-center gap-5
                  w-fit text-sm font-medium
                  border-b border-neutral-300
                  pb-3 hover:border-violet-600
                  transition-colors
                "
              >
                Explore Opportunities

                <ArrowDown
                  size={17}
                  className="text-violet-600 group-hover:translate-y-1 transition-transform"
                />
              </a>

            </div>

          </motion.div>


          {/* HERO VISUAL */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="
              relative mt-12 md:mt-16
              w-full
              h-[240px]
              sm:h-[340px]
              md:h-[440px]
              lg:h-[480px]
              overflow-hidden
            "
          >

            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=2000&auto=format&fit=crop"
              alt="People collaborating at work"
              className="
                w-full h-full object-cover
                grayscale
              "
            />

            <div className="
              absolute inset-0
              bg-gradient-to-t from-black/60 via-black/10 to-transparent
            " />

            <div className="
              absolute bottom-6 md:bottom-10
              left-6 md:left-12 right-6 md:right-12
              flex flex-col sm:flex-row
              sm:items-end justify-between gap-5
            ">

              <div>

                <p className="
                  text-[10px] tracking-[0.2em]
                  text-white/70 uppercase mb-3
                ">
                  THE WIDWORK EXPERIENCE
                </p>

                <h2 className="
                  text-xl sm:text-2xl md:text-4xl
                  font-medium tracking-tight
                  text-white
                ">
                  Think. Create. Make an impact.
                </h2>

              </div>

              <span className="
                w-12 h-12 rounded-full
                border border-white/50
                flex items-center justify-center
                text-white shrink-0
              ">
                <ArrowUpRight size={21} />
              </span>

            </div>

          </motion.div>

        </div>

      </section>


      {/* ================= INTRODUCTION ================= */}

      <section className="w-full py-16 md:py-24 lg:py-28">

        <div className="
          w-full px-5 md:px-10 lg:px-14 xl:px-20
          grid grid-cols-1 lg:grid-cols-12
          gap-8 lg:gap-16
        ">

          <div className="lg:col-span-4">

            <div className="flex items-center gap-3">

              <span className="w-6 h-px bg-violet-600" />

              <span className="
                text-[10px] tracking-[0.2em]
                font-semibold uppercase text-violet-600
              ">
                More Than A Workplace
              </span>

            </div>

          </div>


          <div className="lg:col-span-8">

            <h2 className="
              text-3xl sm:text-4xl md:text-5xl
              leading-[1.15]
              tracking-[-0.05em]
              font-medium
              max-w-4xl
            ">
              A place where
              <span className="text-neutral-400">
                {" "}curiosity becomes capability,
              </span>
              and ideas become something real.
            </h2>

            <p className="
              mt-7 md:mt-8
              text-sm md:text-base
              leading-7 text-neutral-500
              max-w-2xl
            ">
              We believe great technology starts with great people.
              We value different perspectives, thoughtful engineering,
              continuous learning, and the ambition to create something
              that matters.
            </p>

          </div>

        </div>

      </section>


      {/* ================= OPPORTUNITIES ================= */}

      <section
        id="opportunities"
        className="w-full py-16 md:py-24 lg:py-28 scroll-mt-24"
      >

        <div className="w-full px-5 md:px-10 lg:px-14 xl:px-20">

          {/* HEADING */}

          <div className="
            flex flex-col md:flex-row
            justify-between md:items-end
            gap-7 mb-10 md:mb-14
          ">

            <div>

              <div className="flex items-center gap-3 mb-6">

                <span className="w-6 h-px bg-violet-600" />

                <span className="
                  text-[10px] tracking-[0.2em]
                  font-semibold uppercase text-violet-600
                ">
                  Find Your Place
                </span>

              </div>

              <h2 className="
                text-4xl sm:text-5xl md:text-6xl
                font-medium tracking-[-0.055em]
              ">
                Explore your
                <span className="text-violet-600"> possibilities.</span>
              </h2>

            </div>

            <p className="
              text-sm leading-7
              text-neutral-500
              max-w-sm
            ">
              Discover the areas where you can contribute,
              develop your skills, and make a difference.
            </p>

          </div>


          {/* OPPORTUNITY LIST */}

          <div className="border-t border-neutral-200">

            {opportunities.map((item, index) => {
              const Icon = item.icon;

              const mailSubject = encodeURIComponent(
                `Career Enquiry - ${item.title}`
              );

              return (
                <motion.a
                  key={item.title}
                  href={`mailto:hello@widwork.com?subject=${mailSubject}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                  }}
                  className="
                    group grid grid-cols-1
                    md:grid-cols-12
                    gap-5 md:gap-8
                    items-center
                    py-7 md:py-9
                    border-b border-neutral-200
                    hover:bg-neutral-50
                    transition-colors duration-300
                    px-3 md:px-5
                  "
                >

                  {/* ICON */}

                  <div className="md:col-span-1">

                    <div className="
                      w-11 h-11
                      border border-neutral-200
                      flex items-center justify-center
                      text-violet-600
                      group-hover:bg-violet-600
                      group-hover:text-white
                      group-hover:border-violet-600
                      transition-all duration-300
                    ">
                      <Icon size={19} strokeWidth={1.6} />
                    </div>

                  </div>


                  {/* TITLE */}

                  <div className="md:col-span-4">

                    <h3 className="
                      text-xl md:text-2xl
                      font-medium tracking-tight
                      group-hover:text-violet-600
                      transition-colors
                    ">
                      {item.title}
                    </h3>

                  </div>


                  {/* DESCRIPTION */}

                  <div className="md:col-span-5">

                    <p className="
                      text-xs md:text-sm
                      text-neutral-500
                      leading-6 max-w-lg
                    ">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">

                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                            text-[9px] uppercase
                            tracking-wider
                            text-neutral-500
                            border border-neutral-200
                            px-2.5 py-1.5
                          "
                        >
                          {tag}
                        </span>
                      ))}

                    </div>

                  </div>


                  {/* ARROW */}

                  <div className="
                    md:col-span-2
                    flex md:justify-end
                  ">

                    <div className="
                      w-10 h-10 rounded-full
                      border border-neutral-200
                      flex items-center justify-center
                      text-neutral-500
                      group-hover:bg-violet-600
                      group-hover:text-white
                      group-hover:border-violet-600
                      transition-all duration-300
                    ">
                      <ArrowUpRight size={18} />
                    </div>

                  </div>

                </motion.a>
              );
            })}

          </div>

          <p className="mt-6 text-xs text-neutral-400">
            These are areas of interest, not confirmed active vacancies.
            Contact us to discuss potential opportunities.
          </p>

        </div>

      </section>

    </main>
  );
};

export default Careers;