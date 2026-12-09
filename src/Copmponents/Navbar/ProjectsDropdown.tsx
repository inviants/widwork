import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import MegaMenu, { type MegaMenuCategory } from "./MegaMenu";

const projectCategories: MegaMenuCategory[] = [
  {
    name: "Featured Projects",
    title: "Featured Projects",
    items: [
      {
        name: "Infrastructure Projects",
        description: "Explore our notable infrastructure developments.",
        href: "#infrastructure-projects",
      },
      {
        name: "Engineering Projects",
        description: "Discover our engineering achievements.",
        href: "#engineering-projects",
      },
      {
        name: "Technology Projects",
        description: "Innovation-driven technology projects.",
        href: "#technology-projects",
      },
      {
        name: "Major Developments",
        description: "Our most significant development initiatives.",
        href: "#major-projects",
      },
      {
        name: "Special Projects",
        description: "Unique projects and specialized solutions.",
        href: "#special-projects",
      },
      {
        name: "Collaborations",
        description: "Projects built through strategic partnerships.",
        href: "#collaborations",
      },
    ],
  },
  {
    name: "Ongoing Projects",
    title: "Currently in Progress",
    items: [
      {
        name: "Infrastructure Development",
        description: "Explore infrastructure projects currently underway.",
        href: "#ongoing-infrastructure",
      },
      {
        name: "Engineering Works",
        description: "Our active engineering initiatives.",
        href: "#ongoing-engineering",
      },
      {
        name: "Technology Initiatives",
        description: "Current technology and innovation projects.",
        href: "#ongoing-technology",
      },
    ],
  },
  {
    name: "Completed Projects",
    title: "Our Achievements",
    items: [
      {
        name: "Delivered Projects",
        description: "Projects successfully delivered.",
        href: "#delivered",
      },
      {
        name: "Engineering Excellence",
        description: "A showcase of our engineering capabilities.",
        href: "#engineering-excellence",
      },
      {
        name: "Past Collaborations",
        description: "Our successful partnerships and collaborations.",
        href: "#past-collaborations",
      },
    ],
  },
  {
    name: "By Industry",
    title: "Projects Across Industries",
    items: [
      {
        name: "Construction",
        description: "Projects in construction and infrastructure.",
        href: "#construction",
      },
      {
        name: "Technology",
        description: "Technology-focused project portfolio.",
        href: "#technology",
      },
      {
        name: "Industrial",
        description: "Industrial development and engineering projects.",
        href: "#industrial",
      },
    ],
  },
];

const ProjectsDropdown: React.FC = () => {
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
        Projects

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
            label="Portfolio"
            categories={projectCategories}
            exploreText="Explore all projects"
            exploreHref="#projects"
          />
        </div>
      )}
    </div>
  );
};



export default ProjectsDropdown;