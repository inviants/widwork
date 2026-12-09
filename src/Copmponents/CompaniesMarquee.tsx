

const companies = [
  { name: "Google", logo: "/companies/google.svg" },
  { name: "Microsoft", logo: "/companies/microsoft.svg" },
  { name: "Amazon", logo: "/companies/amazon.svg" },
  { name: "Meta", logo: "/companies/meta.svg" },
  { name: "Adobe", logo: "/companies/adobe.svg" },
  { name: "IBM", logo: "/companies/ibm.svg" },
  { name: "Nvidia", logo: "/companies/nvidia.svg" },
  { name: "Oracle", logo: "/companies/oracle.svg" },
];

const CompaniesMarquee = () => {
  const duplicatedCompanies = [...companies, ...companies];

  return (
    <section className="w-full overflow-hidden bg-white py-16">

      <style>{`
        @keyframes companyScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .company-marquee {
          animation: companyScroll 35s linear infinite;
        }

        .company-marquee:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .company-marquee {
            animation: none;
          }
        }
      `}</style>

      {/* Marquee */}
      <div className="relative w-full overflow-hidden">

        {/* Gradient Effects */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 md:w-40 bg-gradient-to-r from-white to-transparent" />

        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 md:w-40 bg-gradient-to-l from-white to-transparent" />

        {/* Scrolling Logos */}
        <div className="company-marquee flex w-max items-center">

          {duplicatedCompanies.map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="mx-10 md:mx-16 flex h-20 w-32 md:w-40 shrink-0 items-center justify-center"
            >
              <img
                src={company.logo}
                alt={`${company.name} logo`}
                className="max-h-10 max-w-32 object-contain grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default CompaniesMarquee;