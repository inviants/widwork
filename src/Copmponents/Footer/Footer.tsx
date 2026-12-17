import React from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Mail,
} from "lucide-react";

// ----------------------------------
// NAVIGATION LINKS
// ----------------------------------

const companyLinks = [
  { label: "About WIDWORK", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Why WIDWORK", href: "#why-us" },
  { label: "Our Projects", href: "#projects" },
  { label: "Careers", href: "/careers" },
];

const serviceLinks = [
  { label: "Uniforms & Textiles", href: "#services" },
  { label: "ISP & Connectivity", href: "#services" },
  { label: "IT Infrastructure", href: "#services" },
  { label: "Marketing & Branding", href: "#services" },
  { label: "CCTV & Security", href: "#services" },
  { label: "IoT & Automation", href: "#services" },
  { label: "Smart Manufacturing", href: "#services" },
  { label: "Software & Websites", href: "#services" },
];

const supportLinks = [
  { label: "Contact Us", href: "/register" },
  { label: "Become a Partner", href: "/register" },
  { label: "Business Enquiries", href: "mailto:hello@widwork.com" },
  { label: "Join Our Network", href: "/careers" },
];

// ----------------------------------
// SOCIAL ICONS
// ----------------------------------

const socialLinks = [
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8 10H5v9h3v-9Zm-1.5-5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM19 13.5c0-2.7-1.45-3.95-3.38-3.95a2.92 2.92 0 0 0-2.62 1.45V10h-3v9h3v-4.7c0-1.24.24-2.44 1.77-2.44 1.51 0 1.53 1.42 1.53 2.52V19h3v-5.5Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
];

// ----------------------------------
// FEATURE CARDS
// ----------------------------------

const featureCards = [
  {
    title: "Post enquiry",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=85&auto=format&fit=crop",
    href: "/register",
  },
  {
    title: "Our Services",
    
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=85&auto=format&fit=crop",
    href: "#services",
  },
  {
    title: "Partnerships",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1000&q=85&auto=format&fit=crop",
    href: "#contact",
  },
];

// ----------------------------------
// REUSABLE LINK COLUMN
// ----------------------------------

interface LinkColumnProps {
  title: string;
  links: { label: string; href: string }[];
  grid?: boolean;
}

const LinkColumn: React.FC<LinkColumnProps> = ({
  title,
  links,
  grid = false,
}) => {
  return (
    <div>
      <h3 className="mb-6 text-[11px] font-medium text-neutral-500 sm:mb-7">
        {title}
      </h3>

      <ul
        className={
          grid
            ? "grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-1 sm:gap-y-5"
            : "space-y-4 sm:space-y-5"
        }
      >
        {links.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="text-[12px] leading-5 text-neutral-200 transition-colors duration-200 hover:text-violet-400 sm:text-[13px]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ----------------------------------
// FOOTER
// ----------------------------------

const Footer: React.FC = () => {
  return (
    <footer className="relative isolate overflow-hidden bg-[#101010] text-white">

      {/* BACKGROUND WATERMARK */}

      <div className="pointer-events-none absolute bottom-[-2vw] left-0 z-0 w-full select-none overflow-hidden text-center">
        <span className="block whitespace-nowrap text-[25vw] font-semibold leading-[0.78] tracking-[-0.105em] text-white/[0.018]">
          widwork
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8 md:px-10 lg:px-16">

        {/* TOP FOOTER */}

        <div className="grid grid-cols-1 gap-10 pb-12 pt-14 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-12 lg:gap-8 lg:pb-14 lg:pt-20">

          {/* BRAND */}

          <div className="sm:col-span-2 lg:col-span-5 lg:pr-16">

            {/* ICON ONLY LOGO */}

           <a
  href="/"
  aria-label="WIDWORK Home"
  className="inline-flex items-center justify-center"
>
  <img
    src="/icon.png"
    alt="WIDWORK Logo"
    width={64}
    height={64}
    className="block h-12 w-12 object-contain sm:h-14 sm:w-14 md:h-16 md:w-16"
  />
</a>

            <p className="mt-5 max-w-[390px] text-[12px] leading-6 text-neutral-400 sm:mt-6 sm:text-[13px] sm:leading-7">
              Connecting businesses with the right opportunities,
              specialised partners and reliable solutions.
              Building a connected ecosystem for businesses
              across industries.
            </p>

            {/* EMAIL */}

            <a
              href="mailto:hello@widwork.com"
              className="mt-6 inline-flex items-center gap-3 text-[12px] text-neutral-300 transition-colors hover:text-violet-400 sm:mt-7 sm:text-[13px]"
            >
              <Mail size={15} className="text-neutral-500" />
              hello@widwork.com
              <ArrowUpRight size={13} />
            </a>

            {/* SOCIAL LINKS */}

            <div className="mt-8 flex items-center gap-3 sm:mt-9">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#252525] text-neutral-300 transition-all duration-300 hover:bg-violet-600 hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>

          </div>

          {/* COMPANY */}

          <div className="lg:col-span-2">
            <LinkColumn title="Company" links={companyLinks} />
          </div>

          {/* EXPERTISE */}

          <div className="lg:col-span-2">
            <LinkColumn
              title="Our Expertise"
              links={serviceLinks}
              grid
            />
          </div>

          {/* SUPPORT */}

          <div className="lg:col-span-3">
            <LinkColumn title="Get Connected" links={supportLinks} />

            <div className="mt-8">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-500">
                Follow Our Journey
              </p>

              <p className="max-w-[240px] text-[12px] leading-6 text-neutral-400">
                Stay connected with WIDWORK and explore new
                opportunities across our network.
              </p>
            </div>
          </div>

        </div>

        {/* FEATURE IMAGE CARDS */}

        <div className="grid grid-cols-1 gap-4 border-t border-white/[0.07] py-8 sm:grid-cols-2 sm:gap-5 sm:py-10 lg:grid-cols-3">

          {featureCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group relative h-[190px] overflow-hidden rounded-[16px] bg-neutral-800 sm:h-[210px] lg:h-[220px]"
            >
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

              <div className="absolute bottom-0 flex w-full items-end justify-between p-5 md:p-6">
                <div>
                  <h4 className="text-lg font-medium tracking-tight text-white">
                    {card.title}
                  </h4>

                 
                </div>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-violet-400 group-hover:bg-violet-600">
                  <ChevronRight size={16} />
                </span>
              </div>
            </a>
          ))}

        </div>

        {/* BOTTOM BAR */}

        <div className="relative flex flex-col gap-5 border-t border-white/[0.07] py-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">

          <p className="text-[10px] tracking-wide text-neutral-500">
            © {new Date().getFullYear()} WIDWORK. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <a
              href="#privacy"
              className="text-[10px] text-neutral-500 transition-colors hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#terms"
              className="text-[10px] text-neutral-500 transition-colors hover:text-white"
            >
              Terms of Service
            </a>
          </div>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.12em] text-neutral-400 transition-colors hover:text-violet-400"
          >
            BACK TO TOP

            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;