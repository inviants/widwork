import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Cloud,
  Cpu,
  Network,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    id: "01",
    name: "IT Infrastructure",
    category: "INFRASTRUCTURE",
    title: "Building the foundation for digital excellence.",
    description:
      "We design, deploy, and manage reliable IT infrastructure that empowers businesses to operate efficiently, scale confidently, and stay ahead in a connected world.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=85&w=1400&auto=format&fit=crop",
    icon: Network,
    points: ["Infrastructure Design", "Network Solutions", "System Integration"],
  },
  {
    id: "02",
    name: "Software Development",
    category: "ENGINEERING",
    title: "Turning complex ideas into powerful digital products.",
    description:
      "From intelligent applications to enterprise platforms, we engineer scalable software solutions designed around your business goals and real-world challenges.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=85&w=1400&auto=format&fit=crop",
    icon: Code2,
    points: ["Web Applications", "Custom Software", "Product Engineering"],
  },
  {
    id: "03",
    name: "Cloud Solutions",
    category: "CLOUD & DEVOPS",
    title: "Moving businesses towards a smarter cloud.",
    description:
      "Build a flexible, secure, and scalable digital environment with modern cloud architecture, deployment automation, and infrastructure management.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=85&w=1400&auto=format&fit=crop",
    icon: Cloud,
    points: ["Cloud Architecture", "DevOps Automation", "Cloud Migration"],
  },
  {
    id: "04",
    name: "AI & Automation",
    category: "INTELLIGENT SYSTEMS",
    title: "Making technology work smarter for everyone.",
    description:
      "We integrate intelligent technologies and automation into business processes to improve productivity, simplify operations, and unlock new possibilities.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=85&w=1400&auto=format&fit=crop",
    icon: Cpu,
    points: ["AI Integration", "Process Automation", "Intelligent Systems"],
  },
  {
    id: "05",
    name: "Cybersecurity",
    category: "DIGITAL SECURITY",
    title: "Protecting what keeps your business moving.",
    description:
      "Strengthen your digital environment with security-focused infrastructure, risk assessment, and proactive protection strategies.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=85&w=1400&auto=format&fit=crop",
    icon: ShieldCheck,
    points: ["Security Assessment", "Data Protection", "Network Security"],
  },
];

const OurServices: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex];
  const ActiveIcon = activeService.icon;

  return (
    <section
      id="services"
      className="relative w-full bg-white py-20 md:py-28 overflow-hidden"
    >
      {/* FULL WIDTH CONTAINER */}
      <div className="w-full px-5 md:px-10 lg:px-14 xl:px-20">

        {/* SECTION HEADING */}
        <div className="text-center mb-12 md:mb-16">

          <h2 className="
            text-4xl sm:text-5xl md:text-6xl
            font-medium tracking-[-0.05em]
            text-neutral-950
          ">
            Our Services
          </h2>

          <p className="
            max-w-xl mx-auto mt-5
            text-sm md:text-base
            leading-7 text-neutral-500
          ">
            Empowering businesses through technology,
            engineering excellence, and intelligent infrastructure.
          </p>

        </div>


        {/* SERVICE TABS */}
        <div className="
          grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5
          w-full
          border border-neutral-200
          overflow-hidden
          mb-0
        ">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <button
                key={service.id}
                onClick={() => setActiveIndex(index)}
                className={`
                  relative flex items-center justify-center
                  gap-2.5 px-3 py-5
                  text-sm font-medium
                  transition-all duration-300
                  border-r border-b lg:border-b-0 border-neutral-200
                  ${
                    activeIndex === index
                      ? "bg-neutral-950 text-white"
                      : "bg-white text-neutral-500 hover:bg-neutral-50 hover:text-neutral-950"
                  }
                `}
              >
                <Icon size={17} strokeWidth={1.7} />

                <span className="text-xs sm:text-sm">
                  {service.name}
                </span>

                {activeIndex === index && (
                  <motion.span
                    layoutId="service-indicator"
                    className="
                      absolute bottom-0 left-0
                      w-full h-[3px] bg-violet-500
                    "
                  />
                )}
              </button>
            );
          })}

        </div>


        {/* MAIN SERVICE CONTENT */}
        <div className="
          relative w-full
          border border-neutral-200
          overflow-hidden
          bg-[#F7F7F8]
        ">

          <AnimatePresence mode="wait">

            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="
                grid grid-cols-1 lg:grid-cols-2
                min-h-[430px]
              "
            >

              {/* LEFT CONTENT */}
              <div className="
                relative flex flex-col justify-between
                p-7 sm:p-10 md:p-12 lg:p-14 xl:p-16
              ">

                <div>

                  {/* CATEGORY */}
                  <div className="
                    inline-flex items-center gap-2
                    px-3 py-2
                    bg-violet-100 text-violet-700
                    mb-8
                  ">
                    <ActiveIcon size={15} />

                    <span className="text-[10px] font-semibold tracking-wider">
                      {activeService.category}
                    </span>
                  </div>


                  {/* SERVICE LABEL */}
                  <div className="flex items-center gap-3 mb-5">

                    <span className="text-xs font-medium text-violet-600">
                      SERVICE {activeService.id}
                    </span>

                    <span className="h-px w-10 bg-neutral-300" />

                  </div>


                  {/* TITLE */}
                  <h3 className="
                    text-3xl sm:text-4xl
                    lg:text-[42px] xl:text-[48px]
                    leading-[1.12]
                    tracking-[-0.045em]
                    font-medium text-neutral-950
                    max-w-xl
                  ">
                    {activeService.title}
                  </h3>


                  {/* DESCRIPTION */}
                  <p className="
                    mt-6 text-sm md:text-base
                    leading-7 text-neutral-500
                    max-w-xl
                  ">
                    {activeService.description}
                  </p>


                  {/* SERVICE POINTS */}
                  <div className="flex flex-wrap gap-2 mt-7">

                    {activeService.points.map((point) => (
                      <span
                        key={point}
                        className="
                          px-3 py-2
                          text-[11px] text-neutral-600
                          border border-neutral-200
                          bg-white
                        "
                      >
                        {point}
                      </span>
                    ))}

                  </div>

                </div>


                {/* CTA */}
                <a
                  href="#contact"
                  className="
                    group inline-flex items-center gap-3
                    mt-10 text-sm font-semibold
                    text-neutral-950 w-fit
                  "
                >
                  Explore Service

                  <span className="
                    w-9 h-9
                    bg-violet-600 text-white
                    flex items-center justify-center
                    group-hover:bg-neutral-950
                    transition-colors duration-300
                  ">
                    <ArrowUpRight size={17} />
                  </span>
                </a>


                {/* BACKGROUND NUMBER */}
                <span className="
                  absolute top-8 right-8
                  text-7xl md:text-8xl
                  font-semibold text-neutral-200/60
                  pointer-events-none select-none
                ">
                  {activeService.id}
                </span>

              </div>


              {/* RIGHT IMAGE */}
              <div className="
                relative min-h-[300px]
                lg:min-h-full
                overflow-hidden bg-neutral-200
              ">

                <motion.img
                  key={activeService.image}
                  src={activeService.image}
                  alt={activeService.name}
                  initial={{ scale: 1.08, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="
                    absolute inset-0
                    w-full h-full object-cover
                    grayscale
                    hover:grayscale-0
                    transition-all duration-700
                  "
                />

                <div className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/40 via-transparent to-transparent
                " />


                {/* IMAGE INFORMATION */}
                <div className="
                  absolute bottom-7 left-7 right-7
                  flex justify-between items-end
                ">

                  <div>

                    <p className="
                      text-white/70 text-[10px]
                      tracking-[0.2em] uppercase mb-2
                    ">
                      WIDWORK / SERVICES
                    </p>

                    <h4 className="
                      text-white text-xl md:text-2xl
                      font-medium
                    ">
                      {activeService.name}
                    </h4>

                  </div>

                  <div className="
                    w-12 h-12 rounded-full
                    border border-white/50
                    flex items-center justify-center
                    text-white
                  ">
                    <ArrowDownRight size={21} />
                  </div>

                </div>

              </div>

            </motion.div>

          </AnimatePresence>

        </div>


        {/* BOTTOM NAVIGATION */}
        <div className="
          flex flex-col sm:flex-row
          items-start sm:items-center
          justify-between gap-5
          mt-7
        ">

          <p className="text-xs text-neutral-400">
            Discover how we create meaningful impact through technology.
          </p>

          <div className="flex items-center gap-2">

            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${service.name}`}
                className={`
                  h-1.5 rounded-full
                  transition-all duration-300
                  ${
                    activeIndex === index
                      ? "w-8 bg-violet-600"
                      : "w-2 bg-neutral-300 hover:bg-neutral-500"
                  }
                `}
              />
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default OurServices;