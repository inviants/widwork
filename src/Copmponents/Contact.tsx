import React from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
} from "lucide-react";

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative bg-[#F8F8F7] text-neutral-950 py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">

        {/* Section Header */}
        <div className="flex items-center gap-3 mb-16">
          <span className="w-6 h-[1px] bg-violet-600" />
          <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-violet-600">
            Get in Touch
          </span>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-neutral-200">

          {/* Left Content */}
          <div className="lg:col-span-5 py-12 lg:py-16 lg:pr-12 lg:border-r border-neutral-200">

            <h2 className="text-[42px] sm:text-5xl md:text-[62px] leading-[1.08] tracking-[-0.055em] font-medium">
              Let's build
              <br />
              something
              <br />
              <span className="text-violet-600">meaningful.</span>
            </h2>

            <p className="text-sm md:text-base text-neutral-500 leading-7 max-w-sm mt-8">
              Have an idea, a challenge, or a project in mind?
              Let's connect and explore what's possible together.
            </p>

            {/* Contact Details */}
            <div className="mt-16 space-y-8">

              <div className="flex items-start gap-4">
                <Mail
                  size={18}
                  strokeWidth={1.5}
                  className="text-violet-600 mt-1"
                />

                <div>
                  <p className="text-[10px] tracking-[0.18em] text-neutral-400 font-semibold uppercase">
                    Email Us
                  </p>

                  <a
                    href="mailto:hello@widwork.com"
                    className="text-sm mt-2 inline-block hover:text-violet-600 transition-colors"
                  >
                    hello@widwork.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="text-violet-600 mt-1"
                />

                <div>
                  <p className="text-[10px] tracking-[0.18em] text-neutral-400 font-semibold uppercase">
                    Location
                  </p>

                  <p className="text-sm mt-2 text-neutral-700">
                    India · Working Worldwide
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 py-12 lg:py-16 lg:pl-16">

            <div className="flex justify-between items-center mb-10">
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-neutral-500">
                Tell us about your project
              </p>

              <span className="text-[10px] text-neutral-400">
                RESPONSE WITHIN 24–48 HOURS
              </span>
            </div>

            <form className="space-y-9">

              {/* Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                <div>
                  <label className="block text-xs text-neutral-500 mb-3">
                    Your Name
                  </label>

                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-transparent border-b border-neutral-300 py-3 text-sm outline-none placeholder:text-neutral-400 focus:border-violet-600 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-500 mb-3">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="john@company.com"
                    className="w-full bg-transparent border-b border-neutral-300 py-3 text-sm outline-none placeholder:text-neutral-400 focus:border-violet-600 transition-colors"
                  />
                </div>

              </div>

              {/* Company */}
              <div>
                <label className="block text-xs text-neutral-500 mb-3">
                  Company / Organization
                </label>

                <input
                  type="text"
                  placeholder="Your company name"
                  className="w-full bg-transparent border-b border-neutral-300 py-3 text-sm outline-none placeholder:text-neutral-400 focus:border-violet-600 transition-colors"
                />
              </div>

              {/* Service */}
              <div>
                <label className="block text-xs text-neutral-500 mb-3">
                  What can we help you with?
                </label>

                <select
                  defaultValue=""
                  className="w-full bg-transparent border-b border-neutral-300 py-3 text-sm outline-none text-neutral-500 focus:border-violet-600 transition-colors"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>IT Infrastructure</option>
                  <option>Software Development</option>
                  <option>Cloud Solutions</option>
                  <option>Digital Transformation</option>
                  <option>Consulting</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs text-neutral-500 mb-3">
                  Tell us about your project
                </label>

                <textarea
                  rows={3}
                  placeholder="Share a few details about your requirements..."
                  className="w-full resize-none bg-transparent border-b border-neutral-300 py-3 text-sm outline-none placeholder:text-neutral-400 focus:border-violet-600 transition-colors"
                />
              </div>

              {/* Submit */}
              <div className="pt-3">
                <button
                  type="button"
                  className="group inline-flex items-center gap-8 bg-neutral-950 text-white px-7 py-4 text-sm hover:bg-violet-600 transition-colors duration-300"
                >
                  Send Enquiry

                  <ArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </button>
              </div>

            </form>
          </div>

        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-neutral-200 mt-8">

          <div className="py-6 sm:border-r border-neutral-200">
            <p className="text-[10px] tracking-[0.18em] text-neutral-400 uppercase">
              Our Approach
            </p>
            <p className="text-sm mt-2">Thoughtful. Technical. Reliable.</p>
          </div>

          <div className="py-6 sm:px-8 sm:border-r border-neutral-200">
            <p className="text-[10px] tracking-[0.18em] text-neutral-400 uppercase">
              Our Focus
            </p>
            <p className="text-sm mt-2">Building What's Next.</p>
          </div>

          <div className="py-6 sm:pl-8">
            <p className="text-[10px] tracking-[0.18em] text-neutral-400 uppercase">
              Start a Conversation
            </p>
            <a
              href="mailto:hello@widwork.com"
              className="text-sm mt-2 inline-flex items-center gap-2 hover:text-violet-600 transition-colors"
            >
              Let's talk
              <ArrowRight size={14} />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;