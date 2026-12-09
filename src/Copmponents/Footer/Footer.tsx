import React from "react";
import { ArrowUpRight } from "lucide-react";

const companyLinks = [
  { label: "Our Services", href: "#OurServices" },
  { label: "Why Widwork", href: "#why-us" },
  { label: "Our Projects", href: "#projects" },
  { label: "Careers", href: "#careers" },
];

const serviceLinks = [
  "IT Infrastructure",
  "Software Development",
  "Cloud Solutions",
  "AI & Automation",
  "Cybersecurity",
];

const socialLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "GitHub", href: "#" },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0B0D] text-white">

      <div className="max-w-[1400px] mx-auto px-5 md:px-10">

        {/* MAIN FOOTER GRID */}
        <div className="
          grid grid-cols-2
          lg:grid-cols-12
          border-t border-white/[0.09]
        ">

          {/* BRAND */}
          <div className="
            col-span-2 lg:col-span-4
            py-12 md:py-16
            lg:pr-14
            lg:border-r border-white/[0.09]
          ">

            <a href="/" className="inline-block">

              <span className="
                text-[34px]
                font-semibold
                tracking-[-0.065em]
              ">
                wid<span className="text-violet-400">work</span>
              </span>

            </a>

            <p className="
              mt-6
              text-[13px]
              leading-7
              text-neutral-400
              max-w-[310px]
            ">
              Empowering infrastructure through innovation,
              engineering excellence, and intelligent technology.
              Building a more connected world.
            </p>

            <div className="mt-9 flex items-center gap-3">

              <span className="w-2 h-2 rounded-full bg-violet-500" />

              <span className="
                text-[10px]
                tracking-[0.18em]
                uppercase
                text-neutral-500
              ">
                Engineering What's Next
              </span>

            </div>

          </div>


          {/* COMPANY */}
          <div className="
            col-span-1 lg:col-span-2
            py-12 md:py-16
            lg:px-7
            lg:border-r border-white/[0.09]
          ">

            <h3 className="
              text-[10px]
              font-semibold
              tracking-[0.2em]
              uppercase
              text-neutral-500
              mb-8
            ">
              Company
            </h3>

            <ul className="space-y-5">

              {companyLinks.map((item) => (
                <li key={item.label}>

                  <a
                    href={item.href}
                    className="
                      text-[13px]
                      text-neutral-300
                      hover:text-violet-400
                      transition-colors duration-200
                    "
                  >
                    {item.label}
                  </a>

                </li>
              ))}

            </ul>

          </div>


          {/* EXPERTISE */}
          <div className="
            col-span-1 lg:col-span-3
            py-12 md:py-16
            lg:px-8
            lg:border-r border-white/[0.09]
          ">

            <h3 className="
              text-[10px]
              font-semibold
              tracking-[0.2em]
              uppercase
              text-neutral-500
              mb-8
            ">
              Our Expertise
            </h3>

            <ul className="space-y-5">

              {serviceLinks.map((service) => (
                <li key={service}>

                  <a
                    href="#services"
                    className="
                      text-[13px]
                      text-neutral-300
                      hover:text-violet-400
                      transition-colors duration-200
                    "
                  >
                    {service}
                  </a>

                </li>
              ))}

            </ul>

          </div>


          {/* CONTACT & SOCIAL */}
          <div className="
            col-span-2 lg:col-span-3
            py-12 md:py-16
            lg:pl-8
          ">

            <h3 className="
              text-[10px]
              font-semibold
              tracking-[0.2em]
              uppercase
              text-neutral-500
              mb-8
            ">
              Get Connected
            </h3>

            {/* Email */}
            <div>

              <p className="text-[11px] text-neutral-500 mb-3">
                General Enquiries
              </p>

              <a
                href="mailto:hello@widwork.com"
                className="
                  text-[13px]
                  text-neutral-200
                  hover:text-violet-400
                  transition-colors
                "
              >
                hello@widwork.com
              </a>

            </div>


            {/* Social */}
            <div className="mt-9">

              <p className="text-[11px] text-neutral-500 mb-4">
                Follow Our Journey
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-3">

                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="
                      text-[13px]
                      text-neutral-300
                      hover:text-violet-400
                      transition-colors
                    "
                  >
                    {social.label}
                  </a>
                ))}

              </div>

            </div>

          </div>

        </div>


        {/* BOTTOM BAR */}
        <div className="
          border-t border-white/[0.09]
          py-7
          flex flex-col md:flex-row
          justify-between items-start md:items-center
          gap-5
        ">

          <p className="
            text-[10px]
            tracking-[0.12em]
            text-neutral-500
            uppercase
          ">
            © {new Date().getFullYear()} Widwork. All Rights Reserved.
          </p>


          <div className="flex items-center gap-7">

            <a
              href="#privacy"
              className="
                text-[10px]
                tracking-[0.12em]
                text-neutral-500
                hover:text-white
                transition-colors
              "
            >
              Privacy Policy
            </a>

            <a
              href="#terms"
              className="
                text-[10px]
                tracking-[0.12em]
                text-neutral-500
                hover:text-white
                transition-colors
              "
            >
              Terms of Use
            </a>

          </div>


          <a
            href="#home"
            className="
              group flex items-center gap-2
              text-[10px]
              tracking-[0.14em]
              text-neutral-400
              hover:text-violet-400
              transition-colors
            "
          >
            BACK TO TOP

            <ArrowUpRight
              size={14}
              className="
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                transition-transform
              "
            />

          </a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;