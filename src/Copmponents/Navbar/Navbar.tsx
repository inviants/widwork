import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

import ServicesDropdown from "./ServicesDropdown";
import ProjectsDropdown from "./ProjectsDropdown";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [mobileProjects, setMobileProjects] = useState(false);

  const closeMobileMenu = () => {
    setIsOpen(false);
    setMobileServices(false);
    setMobileProjects(false);
  };

  const mobileLinks = [
    { name: "Home", to: "/" },
  ];

  return (
    <header className="
      sticky top-0 z-[100]
      isolate w-full
      border-b border-blue-100/60
      bg-[#F3F8FF]/75
      backdrop-blur-2xl
    ">

      {/* ANIMATED BLUE BACKGROUND */}
      <div className="
        pointer-events-none absolute inset-0 -z-10
        overflow-hidden
      " aria-hidden="true">

        <div className="
          absolute inset-0
          bg-gradient-to-r
          from-[#EFF7FF]
          via-[#F8FBFF]
          to-[#EAF4FF]
        " />

        <div className="navbar-wave navbar-wave-one" />
        <div className="navbar-wave navbar-wave-two" />
        <div className="navbar-wave navbar-wave-three" />
      </div>

      {/* NAVBAR */}
      <nav className="
        mx-auto flex
        h-[72px] md:h-[84px]
        w-[92%] max-w-7xl
        items-center justify-between
      ">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex shrink-0 items-center"
        >
          <img
            src="/widworkmain.png"
            alt="Widwork"
            className="h-9 md:h-10 w-auto object-contain"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="
          hidden lg:flex
          h-full items-center
          gap-8 xl:gap-9
        ">

          <Link
            to="/"
            className="
              text-[14px] font-medium
              text-gray-600
              transition-colors duration-200
              hover:text-blue-600
            "
          >
            Home
          </Link>

          <ServicesDropdown />

          <ProjectsDropdown />

          <Link
            to="/careers"
            className="
              text-[14px] font-medium
              text-gray-600
              transition-colors duration-200
              hover:text-blue-600
            "
          >
            Careers
          </Link>

        </div>

        {/* DESKTOP CTA */}
        <div className="hidden lg:flex shrink-0 items-center">
          <Link
            to="/register"
            className="
              group flex items-center gap-3
              rounded-full
              bg-[#171717]
              px-5 py-3
              text-[13px] font-medium
              text-white
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-blue-700
              hover:shadow-lg hover:shadow-blue-200/50
            "
          >
            Login/Signup

            <ArrowUpRight
              size={16}
              className="
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </Link>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="
            lg:hidden rounded-lg
            p-2 text-gray-800
            transition-colors
            hover:bg-blue-50
          "
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X size={25} strokeWidth={1.7} />
          ) : (
            <Menu size={25} strokeWidth={1.7} />
          )}
        </button>

      </nav>

      {/* MOBILE NAVIGATION */}
      <div
        className={`
          lg:hidden absolute top-full left-0
          w-full
          border-b border-blue-100/70
          bg-[#F4F9FF]/90
          backdrop-blur-2xl
          shadow-[0_15px_35px_rgba(37,99,235,0.07)]
          transition-all duration-300
          ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }
        `}
      >

        <div className="
          mx-auto flex w-[92%] max-w-7xl
          flex-col py-5
        ">

          {/* HOME */}
          {mobileLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              onClick={closeMobileMenu}
              className="
                border-b border-blue-100/60
                py-4 text-[15px]
                font-medium text-gray-600
                transition-colors
                hover:text-blue-600
              "
            >
              {link.name}
            </Link>
          ))}

          {/* SERVICES */}
          <div className="border-b border-blue-100/60">

            <button
              onClick={() => {
                setMobileServices(!mobileServices);
                setMobileProjects(false);
              }}
              className="
                flex w-full items-center
                justify-between py-4
                text-[15px] font-medium
                text-gray-600
                hover:text-blue-600
              "
            >
              Services

              <ChevronDown
                size={18}
                className={`
                  transition-transform duration-300
                  ${mobileServices ? "rotate-180 text-blue-600" : ""}
                `}
              />
            </button>

            <div
              className={`
                grid transition-all duration-300
                ${
                  mobileServices
                    ? "grid-rows-[1fr] opacity-100 pb-4"
                    : "grid-rows-[0fr] opacity-0"
                }
              `}
            >
              <div className="overflow-hidden pl-4 flex flex-col">
                {[
                  "Infrastructure",
                  "Engineering",
                  "Consultancy",
                  "Technology",
                ].map((item) => (
                  <Link
                    key={item}
                    to="/#services"
                    onClick={closeMobileMenu}
                    className="
                      py-2.5 text-sm
                      text-gray-500
                      transition-colors
                      hover:text-blue-600
                    "
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* PROJECTS */}
          <div className="border-b border-blue-100/60">

            <button
              onClick={() => {
                setMobileProjects(!mobileProjects);
                setMobileServices(false);
              }}
              className="
                flex w-full items-center
                justify-between py-4
                text-[15px] font-medium
                text-gray-600
                hover:text-blue-600
              "
            >
              Projects

              <ChevronDown
                size={18}
                className={`
                  transition-transform duration-300
                  ${mobileProjects ? "rotate-180 text-blue-600" : ""}
                `}
              />
            </button>

            <div
              className={`
                grid transition-all duration-300
                ${
                  mobileProjects
                    ? "grid-rows-[1fr] opacity-100 pb-4"
                    : "grid-rows-[0fr] opacity-0"
                }
              `}
            >
              <div className="overflow-hidden pl-4 flex flex-col">
                {[
                  "Featured Projects",
                  "Ongoing Projects",
                  "Completed Projects",
                  "Projects by Industry",
                ].map((item) => (
                  <Link
                    key={item}
                    to="/#projects"
                    onClick={closeMobileMenu}
                    className="
                      py-2.5 text-sm
                      text-gray-500
                      transition-colors
                      hover:text-blue-600
                    "
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* CAREERS */}
          <Link
            to="/careers"
            onClick={closeMobileMenu}
            className="
              border-b border-blue-100/60
              py-4 text-[15px]
              font-medium text-gray-600
              transition-colors
              hover:text-blue-600
            "
          >
            Careers
          </Link>

          {/* MOBILE CTA */}
          <Link
            to="/register"
            onClick={closeMobileMenu}
            className="
              mt-6 flex items-center
              justify-center gap-3
              rounded-full
              bg-[#171717]
              py-3.5
              text-sm font-medium
              text-white
              transition-all duration-300
              hover:bg-blue-700
            "
          >
            Login/Signup
            <ArrowUpRight size={16} />
          </Link>

        </div>
      </div>

      {/* ANIMATION */}
      <style>{`
        .navbar-wave {
          position: absolute;
          width: 55%;
          height: 180px;
          top: -100px;
          left: 50%;
          border-radius: 50%;
          filter: blur(55px);
          will-change: transform;
        }

        .navbar-wave-one {
          background: radial-gradient(
            ellipse at center,
            rgba(147, 197, 253, 0.42) 0%,
            rgba(191, 219, 254, 0.22) 50%,
            transparent 75%
          );
          animation: navbarWaveOne 13s ease-in-out infinite alternate;
        }

        .navbar-wave-two {
          width: 45%;
          top: -65px;
          background: radial-gradient(
            ellipse at center,
            rgba(186, 230, 253, 0.45) 0%,
            rgba(219, 239, 255, 0.2) 55%,
            transparent 75%
          );
          animation: navbarWaveTwo 17s ease-in-out infinite alternate;
        }

        .navbar-wave-three {
          width: 35%;
          top: -90px;
          background: radial-gradient(
            ellipse at center,
            rgba(191, 219, 254, 0.35) 0%,
            transparent 75%
          );
          animation: navbarWaveThree 20s ease-in-out infinite alternate;
        }

        @keyframes navbarWaveOne {
          0% {
            transform: translateX(-60%) translateY(0) scale(1);
          }
          100% {
            transform: translateX(-35%) translateY(15px) scale(1.2);
          }
        }

        @keyframes navbarWaveTwo {
          0% {
            transform: translateX(-35%) translateY(10px) scale(1.1);
          }
          100% {
            transform: translateX(-65%) translateY(-10px) scale(0.95);
          }
        }

        @keyframes navbarWaveThree {
          0% {
            transform: translateX(-55%) translateY(0) scale(0.9);
          }
          100% {
            transform: translateX(-30%) translateY(15px) scale(1.15);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .navbar-wave-one,
          .navbar-wave-two,
          .navbar-wave-three {
            animation: none;
          }
        }
      `}</style>

    </header>
  );
};

export default Navbar;