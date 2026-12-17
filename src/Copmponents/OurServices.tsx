import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Shirt,
  Wifi,
  Network,
  Megaphone,
  ShieldCheck,
  Cpu,
  Factory,
  Code2,
} from "lucide-react";

const services = [
  {
    id: "01",
    name: "Uniforms & Textiles",
    category: "APPAREL & TEXTILES",
    title: "Delivering professional identity through quality textiles.",
    description:
      "Explore comprehensive uniform and textile solutions tailored to healthcare, education, hospitality, corporate and industrial sectors. WIDWORK connects businesses with manufacturing and bulk-supply partners for customised designs, branding and institutional textile solutions.",
    image:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=85&w=1400&auto=format&fit=crop",
    icon: Shirt,
    points: [
      "Hospital & Healthcare Uniforms",
      "School & Educational Uniforms",
      "Hotel & Hospitality Uniforms",
      "Corporate & Promotional Apparel",
      "Industrial Uniforms & Workwear",
      "Hospital & Institutional Linens",
      "Customised Garment Manufacturing",
      "Logo Embroidery & Branding",
    ],
    partner:
      "Founding fulfilment partner: Hangerage Ecom and Textile Pvt. Ltd.",
  },
  {
    id: "02",
    name: "ISP & Connectivity",
    category: "INTERNET & CONNECTIVITY",
    title: "Connecting businesses without boundaries.",
    description:
      "Discover scalable internet and enterprise connectivity solutions for modern businesses. WIDWORK connects organisations with suitable telecom and ISP partners for high-speed internet, secure connectivity and multi-location communication requirements.",
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=85&w=1400&auto=format&fit=crop",
    icon: Wifi,
    points: [
      "Internet Leased Line (ILL)",
      "Enterprise Broadband",
      "Managed Wi-Fi Solutions",
      "MPLS Connectivity",
      "SD-WAN Solutions",
      "Point-to-Point Connectivity",
      "Last-Mile Connectivity",
      "Campus & Township Wi-Fi",
      "Multi-Location Enterprise Connectivity",
      "Dedicated Internet Access",
    ],
  },
  {
    id: "03",
    name: "IT Infrastructure",
    category: "INFRASTRUCTURE & COMMUNICATIONS",
    title: "Building the foundation for a connected enterprise.",
    description:
      "Explore end-to-end IT infrastructure, networking and communication solutions that support business efficiency, scalability and digital transformation. WIDWORK connects enterprise requirements with specialist fulfilment partners for infrastructure design, deployment, integration and management.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=85&w=1400&auto=format&fit=crop",
    icon: Network,
    points: [
      "Enterprise Networking – LAN & WAN",
      "Structured Cabling Solutions",
      "Optical Fibre Infrastructure",
      "Data Centre Infrastructure",
      "Server & Storage Solutions",
      "Network Design & Implementation",
      "Unified Communication Solutions",
      "IP Telephony & EPABX",
      "Video Conferencing Solutions",
      "IT Hardware & System Integration",
      "Network Security Solutions",
      "IT Infrastructure AMC & Managed Services",
    ],
  },
  {
    id: "04",
    name: "Marketing & Branding",
    category: "MARKETING & BUSINESS GROWTH",
    title: "Transforming brands into business growth opportunities.",
    description:
      "Discover strategic marketing and advertising solutions that help businesses establish a strong market presence, reach relevant audiences and generate new commercial opportunities. Through specialist marketing partners, WIDWORK connects businesses with creative, digital and performance-driven marketing capabilities.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=85&w=1400&auto=format&fit=crop",
    icon: Megaphone,
    points: [
      "Digital Marketing Solutions",
      "Social Media Marketing",
      "Meta & Google Advertising",
      "Search Engine Optimisation (SEO)",
      "B2B Lead Generation",
      "Brand Strategy & Development",
      "Creative Designing",
      "Content & Video Marketing",
      "Online Reputation Management",
      "Outdoor & Traditional Advertising",
      "WhatsApp, SMS & Email Marketing",
      "Marketing Automation & CRM",
      "Outsourced CMO Services",
      "Go-to-Market Strategy & Consulting",
    ],
    partner:
      "Founding fulfilment partner: NN Ad World and Marketing Solutions – Trade Bugg.",
  },
  {
    id: "05",
    name: "CCTV & Security",
    category: "SAFETY & SECURITY",
    title: "Creating safer and smarter business environments.",
    description:
      "Explore intelligent surveillance and electronic security solutions designed to protect business assets, infrastructure and operational environments. WIDWORK connects organisations with specialised security solution providers for system design, installation, integration and maintenance.",
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=85&w=1400&auto=format&fit=crop",
    icon: ShieldCheck,
    points: [
      "IP & HD CCTV Surveillance",
      "Enterprise Video Surveillance",
      "Centralised Monitoring Solutions",
      "AI-Based Video Analytics",
      "Biometric Attendance Systems",
      "Access Control Solutions",
      "Intrusion Detection Systems",
      "Video Management Systems (VMS)",
      "Remote Monitoring Solutions",
      "CCTV Installation & Maintenance",
      "Integrated Electronic Security Systems",
    ],
  },
  {
    id: "06",
    name: "IoT & Automation",
    category: "INTELLIGENT TECHNOLOGY",
    title: "Connecting devices, data and intelligent operations.",
    description:
      "Discover intelligent IoT and automation solutions that enable businesses to connect devices, monitor assets and automate operational processes. WIDWORK connects organisations with technology partners specialising in smart systems, real-time monitoring and customised automation solutions.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=85&w=1400&auto=format&fit=crop",
    icon: Cpu,
    points: [
      "Industrial Internet of Things (IIoT)",
      "Smart Sensors & Connected Devices",
      "PLC & SCADA Solutions",
      "Remote Asset Monitoring",
      "Process Automation",
      "Smart Building Automation",
      "Energy Monitoring & Management",
      "Environmental Monitoring",
      "IoT Gateways & Connectivity",
      "Machine-to-Machine Communication",
      "Customised IoT Solutions",
      "Real-Time Monitoring Dashboards",
    ],
  },
  {
    id: "07",
    name: "Smart Manufacturing",
    category: "INDUSTRIAL DIGITAL TRANSFORMATION",
    title: "Engineering the future of intelligent manufacturing.",
    description:
      "Explore Industry 4.0 solutions that bring together industrial automation, connected machinery, artificial intelligence and real-time data analytics. WIDWORK connects manufacturing businesses with specialised fulfilment partners to support digital transformation, productivity improvement and operational optimisation.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=85&w=1400&auto=format&fit=crop",
    icon: Factory,
    points: [
      "Smart Factory Solutions",
      "Manufacturing Execution Systems (MES)",
      "Industrial Robotics",
      "Predictive Maintenance",
      "Digital Twin Solutions",
      "Machine Vision & Quality Inspection",
      "Production Monitoring Systems",
      "Overall Equipment Effectiveness (OEE)",
      "Industrial Data Analytics",
      "AI-Driven Manufacturing",
      "IT & OT Integration",
      "Industrial Energy Optimisation",
      "Manufacturing Digital Transformation",
    ],
  },
  {
    id: "08",
    name: "Software & Websites",
    category: "SOFTWARE & DIGITAL SOLUTIONS",
    title: "Turning business requirements into digital possibilities.",
    description:
      "Discover scalable software and digital development solutions tailored to modern business requirements. WIDWORK connects organisations with experienced development partners for websites, enterprise applications, e-commerce platforms, business management systems and customised digital solutions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=85&w=1400&auto=format&fit=crop",
    icon: Code2,
    points: [
      "Corporate Website Development",
      "E-commerce Website Development",
      "Custom Software Development",
      "Mobile Application Development",
      "ERP Solutions",
      "CRM Solutions",
      "SaaS Application Development",
      "Business Process Automation",
      "API Development & Integration",
      "AI Chatbots & Business Assistants",
      "UI/UX Design",
      "Web Hosting & Cloud Solutions",
      "Software Maintenance & Support",
    ],
  },
];

const OurServices: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex];
  const ActiveIcon = activeService.icon;

  return (
    <section
      id="services"
      className="relative w-full bg-white py-16 md:py-28"
    >
      <style>{`
        .services-scrollbar-hidden {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .services-scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }

        .mobile-category-scroll {
          scroll-snap-type: y mandatory;
          -webkit-overflow-scrolling: touch;
        }

        .mobile-category-item {
          scroll-snap-align: start;
          scroll-snap-stop: always;
        }
      `}</style>

      <div className="w-full px-5 md:px-10 lg:px-14 xl:px-20">

        {/* SECTION HEADING */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="
            text-4xl sm:text-5xl md:text-6xl
            font-medium tracking-[-0.05em]
            text-neutral-950
          ">
            Business Categories
          </h2>

          <p className="
            max-w-2xl mx-auto mt-5
            text-sm md:text-base
            leading-7 text-neutral-500
          ">
            One Network. Multiple Industries. Endless Business Opportunities.
            WIDWORK connects genuine business requirements with suitable
            fulfilment partners, enabling collaboration, business growth and
            new earning opportunities.
          </p>
        </div>

        {/* DESKTOP CATEGORY TABS */}
        <div className="
          hidden lg:grid
          grid-cols-4
          w-full
          border border-neutral-200
          overflow-hidden
        ">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <button
                key={service.id}
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
                className={`
                  relative flex items-center justify-center
                  gap-2.5 px-3 py-5
                  text-sm font-medium
                  transition-all duration-300
                  border-r border-b border-neutral-200
                  ${
                    activeIndex === index
                      ? "bg-neutral-950 text-white"
                      : "bg-white text-neutral-500 hover:bg-neutral-50 hover:text-neutral-950"
                  }
                `}
              >
                <Icon size={17} strokeWidth={1.7} />

                <span className="text-sm">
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

        {/* DESKTOP CATEGORY CONTENT */}
        <div className="
          hidden lg:block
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
              className="grid grid-cols-2 min-h-[560px]"
            >
              {/* LEFT CONTENT */}
              <div className="
                relative flex flex-col justify-between
                p-10 xl:p-16
              ">
                <div className="relative z-10">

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

                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-xs font-medium text-violet-600">
                      CATEGORY {activeService.id}
                    </span>

                    <span className="h-px w-10 bg-neutral-300" />
                  </div>

                  <h3 className="
                    text-4xl xl:text-[48px]
                    leading-[1.12]
                    tracking-[-0.045em]
                    font-medium text-neutral-950
                    max-w-xl
                  ">
                    {activeService.title}
                  </h3>

                  <p className="
                    mt-6 text-base
                    leading-7 text-neutral-500
                    max-w-xl
                  ">
                    {activeService.description}
                  </p>

                  {/* BUSINESS SUBCATEGORIES */}
                  <div className="mt-7">
                    <p className="
                      mb-3 text-[10px] font-semibold
                      uppercase tracking-[0.16em]
                      text-neutral-400
                    ">
                      Business Subcategories
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      {activeService.points.map((point) => (
                        <div
                          key={point}
                          className="
                            min-w-0 px-3 py-3
                            text-xs leading-5 text-neutral-600
                            border border-neutral-200
                            bg-white
                          "
                        >
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* FULFILMENT PARTNER */}
                  {activeService.partner && (
                    <p className="
                      mt-5 pl-3
                      border-l-2 border-violet-300
                      text-xs leading-6 text-neutral-500
                    ">
                      {activeService.partner}
                    </p>
                  )}
                </div>

                {/* CTA */}
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    href="#contact"
                    className="
                      group inline-flex items-center gap-3
                      text-sm font-semibold
                      text-neutral-950 w-fit
                    "
                  >
                    Explore Category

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

                  <a
                    href="#contact"
                    className="
                      text-sm font-semibold
                      text-neutral-500
                      hover:text-violet-700
                      transition-colors
                    "
                  >
                    Post an Enquiry
                  </a>
                </div>

                <span className="
                  absolute top-8 right-8
                  text-8xl font-semibold
                  text-neutral-200/60
                  pointer-events-none select-none
                ">
                  {activeService.id}
                </span>
              </div>

              {/* RIGHT IMAGE */}
              <div className="
                relative min-h-full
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
                    grayscale hover:grayscale-0
                    transition-all duration-700
                  "
                />

                <div className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/40 via-transparent to-transparent
                " />

                <div className="
                  absolute bottom-7 left-7 right-7
                  flex justify-between items-end
                ">
                  <div>
                    <p className="
                      text-white/70 text-[10px]
                      tracking-[0.2em] uppercase mb-2
                    ">
                      WIDWORK / BUSINESS CATEGORIES
                    </p>

                    <h4 className="
                      text-white text-2xl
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

        {/* DESKTOP BOTTOM NAVIGATION */}
        <div className="
          hidden lg:flex
          items-center justify-between gap-5
          mt-7
        ">
          <p className="text-xs text-neutral-400">
            Discover opportunities across our growing business network.
          </p>

          <div className="flex items-center gap-2">
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${service.name}`}
                aria-pressed={activeIndex === index}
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

        {/* MOBILE CATEGORY SCROLL */}
        <div className="
          lg:hidden
          mobile-category-scroll
          services-scrollbar-hidden
          -mx-5 px-5
          h-[75svh]
          overflow-y-auto
          overscroll-y-contain
        ">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="
                  mobile-category-item
                  min-h-[75svh]
                  flex flex-col
                  pb-5
                "
              >
                <div className="
                  flex-1
                  border border-neutral-200
                  bg-[#F7F7F8]
                  overflow-hidden
                  flex flex-col
                ">
                  {/* IMAGE */}
                  <div className="
                    relative h-[190px] sm:h-[240px]
                    shrink-0 overflow-hidden
                    bg-neutral-200
                  ">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="
                        absolute inset-0
                        w-full h-full object-cover
                        grayscale
                      "
                    />

                    <div className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-black/50 via-transparent to-transparent
                    " />

                    <div className="
                      absolute bottom-5 left-5 right-5
                      flex items-end justify-between
                    ">
                      <div>
                        <p className="
                          text-white/70 text-[9px]
                          tracking-[0.18em] uppercase mb-2
                        ">
                          WIDWORK / BUSINESS CATEGORIES
                        </p>

                        <h3 className="
                          text-white text-xl sm:text-2xl
                          font-medium
                        ">
                          {service.name}
                        </h3>
                      </div>

                      <span className="
                        text-white/80 text-3xl
                        font-medium
                      ">
                        {service.id}
                      </span>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-5 sm:p-7 flex-1 flex flex-col">

                    <div className="
                      inline-flex items-center gap-2
                      px-3 py-2
                      bg-violet-100 text-violet-700
                      mb-5 w-fit
                    ">
                      <Icon size={14} />

                      <span className="
                        text-[9px] font-semibold tracking-wider
                      ">
                        {service.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <span className="
                        text-[10px] font-medium text-violet-600
                      ">
                        CATEGORY {service.id}
                      </span>

                      <span className="h-px w-8 bg-neutral-300" />
                    </div>

                    <h4 className="
                      text-2xl sm:text-3xl
                      leading-[1.15]
                      tracking-[-0.04em]
                      font-medium text-neutral-950
                    ">
                      {service.title}
                    </h4>

                    <p className="
                      mt-4 text-xs sm:text-sm
                      leading-6 text-neutral-500
                    ">
                      {service.description}
                    </p>

                    {/* BUSINESS SUBCATEGORIES */}
                    <div className="mt-6">
                      <p className="
                        mb-3 text-[9px] font-semibold
                        uppercase tracking-[0.16em]
                        text-neutral-400
                      ">
                        Business Subcategories
                      </p>

                      <div className="grid grid-cols-2 gap-2">
                        {service.points.map((point) => (
                          <div
                            key={point}
                            className="
                              min-w-0
                              border border-neutral-200
                              bg-white
                              px-2.5 py-2.5
                              text-[10px] sm:text-xs
                              leading-4 sm:leading-5
                              text-neutral-600
                            "
                          >
                            {point}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* FULFILMENT PARTNER */}
                    {service.partner && (
                      <p className="
                        mt-5 pl-3
                        border-l-2 border-violet-300
                        text-[10px] sm:text-xs
                        leading-5 text-neutral-500
                      ">
                        {service.partner}
                      </p>
                    )}

                    {/* CTA */}
                    <div className="
                      mt-6 pt-4
                      border-t border-neutral-200
                      flex items-center justify-between
                    ">
                      <a
                        href="#contact"
                        className="
                          inline-flex items-center gap-2
                          text-xs font-semibold text-neutral-950
                        "
                      >
                        Explore Category

                        <span className="
                          w-8 h-8
                          bg-violet-600 text-white
                          flex items-center justify-center
                        ">
                          <ArrowUpRight size={15} />
                        </span>
                      </a>

                      <a
                        href="#contact"
                        className="
                          text-xs font-semibold
                          text-neutral-500
                        "
                      >
                        Post an Enquiry
                      </a>
                    </div>
                  </div>
                </div>

                {/* MOBILE PROGRESS */}
                <div className="
                  flex items-center justify-between
                  pt-3 px-1
                ">
                  <span className="text-[10px] text-neutral-400">
                    {service.name}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {services.map((item, itemIndex) => (
                      <span
                        key={item.id}
                        className={`
                          h-1 rounded-full transition-all duration-300
                          ${
                            index === itemIndex
                              ? "w-6 bg-violet-600"
                              : "w-1.5 bg-neutral-300"
                          }
                        `}
                      />
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default OurServices;