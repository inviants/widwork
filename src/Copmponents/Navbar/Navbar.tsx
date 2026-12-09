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
    { name: "About Us", to: "/#about" },
  ];

  return (
    <header className="w-full bg-white relative z-[100]">

      {/* Navbar */}
      <nav className="w-[92%] max-w-7xl mx-auto h-[76px] md:h-[88px] flex items-center justify-between">

       {/* Logo */}
<Link
  to="/"
  onClick={closeMobileMenu}
  className="flex items-center shrink-0"
>
  <img
    src="/Widwork.png"
    alt="Widwork"
    className="h-9 md:h-10 w-auto object-contain"
  />
</Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-9 h-full">

          <Link
            to="/"
            className="text-[14px] text-gray-500 hover:text-black font-medium transition-colors"
          >
            Home
          </Link>

          <Link
            to="/#about"
            className="text-[14px] text-gray-500 hover:text-black font-medium transition-colors"
          >
            About Us
          </Link>

          {/* Services Mega Menu */}
          <ServicesDropdown />

          {/* Projects Mega Menu */}
          <ProjectsDropdown />

          <Link
            to="/careers"
            className="text-[14px] text-gray-500 hover:text-black font-medium transition-colors"
          >
            Careers
          </Link>

        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/register"
            className="group flex items-center gap-3 px-5 py-3 bg-[#111111] text-white rounded-full text-[13px] font-medium hover:bg-[#333333] transition-all duration-300"
          >
            Login/Signup

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-black"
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

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-[0_15px_35px_rgba(0,0,0,0.06)] transition-all duration-300 ${
          isOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="w-[92%] max-w-7xl mx-auto py-5 flex flex-col">

          {/* Normal Links */}
          {mobileLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              onClick={closeMobileMenu}
              className="py-4 text-[15px] text-gray-600 hover:text-black border-b border-gray-100 transition-colors"
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Services */}
          <div className="border-b border-gray-100">

            <button
              onClick={() => {
                setMobileServices(!mobileServices);
                setMobileProjects(false);
              }}
              className="w-full flex items-center justify-between py-4 text-[15px] text-gray-600 hover:text-black"
            >
              Services

              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  mobileServices ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ${
                mobileServices
                  ? "grid-rows-[1fr] opacity-100 pb-4"
                  : "grid-rows-[0fr] opacity-0"
              }`}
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
                    className="py-2.5 text-sm text-gray-500 hover:text-black"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* Mobile Projects */}
          <div className="border-b border-gray-100">

            <button
              onClick={() => {
                setMobileProjects(!mobileProjects);
                setMobileServices(false);
              }}
              className="w-full flex items-center justify-between py-4 text-[15px] text-gray-600 hover:text-black"
            >
              Projects

              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  mobileProjects ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ${
                mobileProjects
                  ? "grid-rows-[1fr] opacity-100 pb-4"
                  : "grid-rows-[0fr] opacity-0"
              }`}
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
                    className="py-2.5 text-sm text-gray-500 hover:text-black"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* Careers */}
          <Link
            to="/careers"
            onClick={closeMobileMenu}
            className="py-4 text-[15px] text-gray-600 hover:text-black border-b border-gray-100"
          >
            Careers
          </Link>

          {/* Mobile CTA */}
          <Link
            to="/register"
            onClick={closeMobileMenu}
            className="mt-6 flex items-center justify-center gap-3 bg-[#111111] text-white rounded-full py-3.5 text-sm font-medium hover:bg-[#333333] transition-colors"
          >
            Login/Signup
            <ArrowUpRight size={16} />
          </Link>

        </div>
      </div>

    </header>
  );
};

export default Navbar;