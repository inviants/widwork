import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import MegaMenu, { type MegaMenuCategory } from "./MegaMenu";

const serviceCategories: MegaMenuCategory[] = [
  {
    name: "For Business",
    title: "Business",
    items: [
      {
        name: "Infrastructure Development",
        description: "Building reliable and scalable infrastructure solutions.",
        href: "#infrastructure",
      },
      {
        name: "Engineering Services",
        description: "Delivering engineering excellence through innovation.",
        href: "#engineering",
      },
      {
        name: "Technical Consultancy",
        description: "Expert guidance for complex technical challenges.",
        href: "#consultancy",
      },
      {
        name: "Project Management",
        description: "Efficient planning and execution of projects.",
        href: "#management",
      },
      {
        name: "Technology Solutions",
        description: "Modern technology for growing businesses.",
        href: "#technology",
      },
      {
        name: "Smart Solutions",
        description: "Intelligent solutions for modern infrastructure.",
        href: "#smart-solutions",
      },
    ],
  },
  {
    name: "For Teams",
    title: "Teams",
    items: [
      {
        name: "Technical Teams",
        description: "Supporting technical teams with expert solutions.",
        href: "#technical-teams",
      },
      {
        name: "Project Teams",
        description: "Improving project coordination and delivery.",
        href: "#project-teams",
      },
      {
        name: "Operations",
        description: "Streamlining operations and workflows.",
        href: "#operations",
      },
    ],
  },
  {
    name: "For Industries",
    title: "Industries",
    items: [
      {
        name: "Construction",
        description: "Infrastructure and construction solutions.",
        href: "#construction",
      },
      {
        name: "Technology",
        description: "Technology-driven industrial solutions.",
        href: "#technology",
      },
      {
        name: "Manufacturing",
        description: "Engineering solutions for manufacturing.",
        href: "#manufacturing",
      },
    ],
  },
  {
    name: "For Billing",
    title: "Billing & Consultancy",
    items: [
      {
        name: "Project Estimation",
        description: "Accurate project cost estimation.",
        href: "#estimation",
      },
      {
        name: "Technical Auditing",
        description: "Technical reviews and quality assessment.",
        href: "#auditing",
      },
      {
        name: "Consultancy",
        description: "Professional consulting and guidance.",
        href: "#consultancy",
      },
    ],
  },
];

const ServicesDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative h-full flex items-center"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-black font-medium transition-colors"
      >
        Services

        <ChevronDown
          size={15}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="fixed top-[88px] left-0 w-screen z-[90]">
          <MegaMenu
            label="Solutions"
            categories={serviceCategories}
            exploreText="Explore all services"
            exploreHref="#services"
          />
        </div>
      )}
    </div>
  );
};

export default ServicesDropdown;