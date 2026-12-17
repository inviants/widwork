import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BellRing,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  LayoutDashboard,
  ShieldCheck,
  UserRoundPlus,
  Wallet,
  BriefcaseBusiness,
  UserRound,
  Users,
  Laptop,
  Network,
  Building2,
  Factory,
  Handshake,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Sign up on Widwork and get access to your personal partner dashboard. Your dashboard keeps all your leads, updates and earnings in one place.",
    icon: UserRoundPlus,
    tag: "One-time setup",
  },
  {
    number: "02",
    title: "Submit a business lead",
    description:
      "Know a business that needs a service? Add its contact and project details through your dashboard. Once submitted, the lead is shared with the Widwork team.",
    icon: ClipboardList,
    tag: "Generate a lead",
  },
  {
    number: "03",
    title: "Track every update",
    description:
      "Our team reviews and follows up on your lead. You can track its progress in your dashboard as the status changes—from received and contacted to discussion and won.",
    icon: BellRing,
    tag: "Stay informed",
  },
  {
    number: "04",
    title: "Earn your commission",
    description:
      "When a referred opportunity converts into a successful business deal, your eligible commission is calculated according to the agreed terms and shown in your earnings section.",
    icon: CircleDollarSign,
    tag: "Get rewarded",
  },
  {
    number: "05",
    title: "Receive payment in your bank",
    description:
      "After the commission is approved and the required details are verified, Widwork processes the payout to your registered bank account. You can follow the payment status from your dashboard.",
    icon: Wallet,
    tag: "Direct bank payout",
  },
];

const leadStatuses = [
  {
    label: "Lead submitted",
    detail: "Your lead is received",
    state: "done",
  },
  {
    label: "Under review",
    detail: "Widwork team checks the details",
    state: "done",
  },
  {
    label: "In discussion",
    detail: "The team is in touch with the prospect",
    state: "active",
  },
  {
    label: "Deal won",
    detail: "The opportunity is successfully converted",
    state: "upcoming",
  },
];

const HowWidworkWorks: React.FC = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#171717]">

      {/* HERO */}

      <section className="relative isolate overflow-hidden px-6 pb-16 pt-16 md:pb-24 md:pt-24">

        {/* BLUE GRADIENT BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#EFF7FF] via-[#F8FBFF] to-white" />

          <div className="absolute -right-32 -top-36 h-[26rem] w-[26rem] rounded-full bg-blue-200/50 blur-3xl" />

          <div className="absolute -left-32 top-10 h-[22rem] w-[22rem] rounded-full bg-sky-100/60 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-4xl text-center"
          >

           

            <h1 className="text-4xl font-normal leading-[1.08] tracking-[-0.055em] sm:text-5xl md:text-7xl">
              Your network.
              <br />
              <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-sky-400 bg-clip-text text-transparent">
                Your opportunity.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
              Widwork helps you turn business connections into
              opportunities. Share a lead, follow its progress from
              your dashboard, and earn a commission when the deal
              is successfully converted.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">

              <a
                href="/register"
                className="inline-flex items-center gap-5 rounded-md bg-[#102A50] px-6 py-4 text-sm font-medium text-white transition hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200/50"
              >
                Become a partner
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-5 rounded-md border border-blue-200 bg-white/70 px-6 py-4 text-sm font-medium text-slate-700 backdrop-blur-sm transition hover:border-blue-400 hover:bg-blue-50"
              >
                See how it works
                <ArrowRight size={16} />
              </a>

            </div>

          </motion.div>

          {/* DASHBOARD PREVIEW */}

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mx-auto mt-16 max-w-5xl rounded-xl border border-blue-100 bg-[#F5F9FF]/90 p-3 shadow-[0_24px_80px_-45px_rgba(37,99,235,0.25)] backdrop-blur-sm md:mt-20 md:p-5"
          >

            <div className="overflow-hidden rounded-lg border border-blue-100 bg-white">

              <div className="flex items-center justify-between border-b border-blue-100/70 px-5 py-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#102A50] text-white">
                    <LayoutDashboard size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Partner dashboard
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Your activity at a glance
                    </p>
                  </div>

                </div>

                <span className="rounded-full bg-green-50 px-3 py-1.5 text-[10px] font-medium text-green-700">
                  Account active
                </span>

              </div>

              {/* STATS */}

              <div className="grid gap-3 p-4 sm:grid-cols-3 md:p-5">

                <div className="rounded-lg border border-blue-100/70 bg-[#FAFCFF] p-4">
                  <p className="text-xs text-slate-400">Total leads</p>
                  <p className="mt-2 text-3xl tracking-tight">12</p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Leads you have submitted
                  </p>
                </div>

                <div className="rounded-lg border border-blue-100/70 bg-[#FAFCFF] p-4">
                  <p className="text-xs text-slate-400">Converted leads</p>
                  <p className="mt-2 text-3xl tracking-tight">04</p>
                  <p className="mt-1 text-[11px] text-green-600">
                    Successfully closed
                  </p>
                </div>

                <div className="rounded-lg border border-blue-100/70 bg-[#FAFCFF] p-4">
                  <p className="text-xs text-slate-400">Commission earned</p>
                  <p className="mt-2 text-3xl tracking-tight">₹24,000</p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Illustrative dashboard data
                  </p>
                </div>

              </div>

              {/* RECENT ACTIVITY */}

              <div className="grid gap-5 border-t border-blue-100/70 p-4 md:grid-cols-[1.3fr_0.7fr] md:p-5">

                <div>

                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-medium">Recent lead activity</p>
                    <span className="text-[11px] text-slate-400">Example</span>
                  </div>

                  <div className="space-y-3">

                    {[
                      [
                        "Aarav Infrastructure",
                        "Infrastructure Development",
                        "In discussion",
                        "bg-blue-50 text-blue-700",
                      ],
                      [
                        "Northstar Technologies",
                        "Technology Solutions",
                        "Won",
                        "bg-green-50 text-green-700",
                      ],
                      [
                        "Urban Build Co.",
                        "Engineering Services",
                        "Under review",
                        "bg-sky-50 text-sky-700",
                      ],
                    ].map(([name, service, status, badge]) => (

                      <div
                        key={name}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-blue-100/70 px-3 py-3"
                      >

                        <div>
                          <p className="text-xs font-medium">{name}</p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {service}
                          </p>
                        </div>

                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${badge}`}>
                          {status}
                        </span>

                      </div>

                    ))}

                  </div>

                </div>

                {/* PAYOUT */}

                <div className="rounded-lg bg-[#F3F8FF] p-4">

                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Wallet size={16} className="text-blue-600" />
                    Payout overview
                  </div>

                  <p className="mt-5 text-xs text-slate-400">
                    Available commission
                  </p>

                  <p className="mt-1 text-3xl tracking-tight">₹8,500</p>

                  <div className="mt-5 flex items-center gap-2 rounded-md border border-blue-100 bg-white p-3 text-[11px] text-slate-500">
                    <ShieldCheck size={16} className="shrink-0 text-green-600" />
                    Bank details verified
                  </div>

                  <p className="mt-3 text-[10px] leading-5 text-slate-400">
                    Sample figures for illustration. Actual earnings
                    depend on approved and converted leads.
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

        </div>
      </section>


      {/* WHO CAN JOIN WIDWORK */}

      <section className="border-y border-blue-100/70 bg-white px-6 py-20 md:py-24">

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}

          <div className="mx-auto mb-12 max-w-3xl text-center">

            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500">
              Be Part of Our Network
            </p>

            <h2 className="mt-4 text-3xl font-normal tracking-[-0.045em] md:text-5xl">
              Who can <span className="text-blue-600">join Widwork?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
              If you have professional relationships, business connections,
              products or service capabilities, there may be a place for
              you in the Widwork network. Join as an Opportunity Partner
              or a Fulfilment Partner.
            </p>

          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {/* OPPORTUNITY PARTNERS */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/60 md:p-8"
            >

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Users size={22} />
                </div>

                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-600">
                    Share Opportunities
                  </p>

                  <h3 className="mt-1 text-2xl font-medium tracking-tight">
                    Opportunity Partners
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    For people who identify genuine business requirements,
                    make introductions and refer opportunities to the
                    Widwork network.
                  </p>
                </div>

              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">

                {[
                  {
                    icon: BriefcaseBusiness,
                    title: "Sales professionals",
                    detail: "Field sales, corporate sales and business development executives.",
                  },
                  {
                    icon: UserRound,
                    title: "Independent consultants",
                    detail: "Business consultants, advisors and independent sales representatives.",
                  },
                  {
                    icon: Laptop,
                    title: "Freelancers & IT professionals",
                    detail: "Freelancers and specialists with relevant business connections.",
                  },
                  {
                    icon: Network,
                    title: "System integrators",
                    detail: "IT, networking, telecom and technology professionals.",
                  },
                  {
                    icon: Building2,
                    title: "Entrepreneurs & business owners",
                    detail: "People who regularly interact with other businesses.",
                  },
                  {
                    icon: Users,
                    title: "Experienced professionals",
                    detail: "People whose previous roles or territories have helped them build business relationships.",
                  },
                ].map((person) => {

                  const Icon = person.icon;

                  return (
                    <div
                      key={person.title}
                      className="rounded-lg border border-blue-50 bg-[#F7FAFF] p-4 transition hover:border-blue-200 hover:bg-blue-50/70"
                    >

                      <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                        <Icon size={17} className="shrink-0 text-blue-600" />
                        {person.title}
                      </div>

                      <p className="mt-2 text-xs leading-5 text-slate-500">
                        {person.detail}
                      </p>

                    </div>
                  );

                })}

              </div>

              <a
                href="/register"
                className="mt-6 inline-flex items-center gap-3 rounded-md bg-[#102A50] px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Join as an Opportunity Partner
                <ArrowUpRight size={16} />
              </a>

            </motion.div>


            {/* FULFILMENT PARTNERS */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/60 md:p-8"
            >

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <Handshake size={22} />
                </div>

                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sky-700">
                    Fulfil Business Requirements
                  </p>

                  <h3 className="mt-1 text-2xl font-medium tracking-tight">
                    Fulfilment Partners
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    For businesses and professionals with the products,
                    expertise or capacity to deliver solutions to
                    customer requirements.
                  </p>
                </div>

              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">

                {[
                  {
                    icon: Factory,
                    title: "Manufacturers & suppliers",
                    detail: "Businesses supplying products, equipment, textiles and materials.",
                  },
                  {
                    icon: Building2,
                    title: "Service providers",
                    detail: "Agencies and companies delivering specialised business services.",
                  },
                  {
                    icon: Network,
                    title: "IT & system integrators",
                    detail: "Networking, infrastructure, ISP and communication solution providers.",
                  },
                  {
                    icon: Laptop,
                    title: "Software companies",
                    detail: "Website, application, ERP and software development teams.",
                  },
                  {
                    icon: Handshake,
                    title: "Contractors & specialists",
                    detail: "Qualified teams capable of executing projects and installations.",
                  },
                  {
                    icon: BriefcaseBusiness,
                    title: "Distributors & channel partners",
                    detail: "Authorised distributors, resellers and regional business partners.",
                  },
                ].map((partner) => {

                  const Icon = partner.icon;

                  return (
                    <div
                      key={partner.title}
                      className="rounded-lg border border-blue-50 bg-[#F7FAFF] p-4 transition hover:border-blue-200 hover:bg-blue-50/70"
                    >

                      <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                        <Icon size={17} className="shrink-0 text-blue-600" />
                        {partner.title}
                      </div>

                      <p className="mt-2 text-xs leading-5 text-slate-500">
                        {partner.detail}
                      </p>

                    </div>
                  );

                })}

              </div>

              <a
                href="/register"
                className="mt-6 inline-flex items-center gap-3 rounded-md border border-blue-200 bg-white px-5 py-3 text-sm font-medium text-blue-700 transition hover:border-blue-500 hover:bg-blue-50"
              >
                Join as a Fulfilment Partner
                <ArrowUpRight size={16} />
              </a>

            </motion.div>

          </div>

          <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-6 text-slate-400">
            All members must have the right to share the information they submit
            and must follow applicable employment, confidentiality, privacy and
            customer-consent requirements. Partner applications and fulfilment
            capabilities are subject to review.
          </p>

        </div>

      </section>


      {/* HOW IT WORKS */}

      <section
        id="how-it-works"
        className="scroll-mt-20 border-y border-blue-100/70 bg-[#F5F9FF] px-6 py-20 md:py-24"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-2xl">

            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500">
              Simple process
            </p>

            <h2 className="mt-4 text-3xl font-normal tracking-[-0.045em] md:text-5xl">
              How <span className="text-blue-600">Widwork</span> works.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 md:text-base">
              From your first sign-in to your commission payout,
              every step is designed to be clear and trackable.
            </p>

          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">

            {steps.map((step, index) => {

              const Icon = step.icon;

              return (

                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.07,
                  }}
                  className="group flex min-h-[285px] flex-col rounded-lg border border-blue-100 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/50"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs tracking-widest text-blue-200">
                      {step.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
                      <Icon size={19} strokeWidth={1.7} />
                    </div>

                  </div>

                  <h3 className="mt-8 text-lg font-medium tracking-tight">
                    {step.title}
                  </h3>

                  <p className="mt-3 flex-1 text-xs leading-6 text-slate-500">
                    {step.description}
                  </p>

                  <span className="mt-5 inline-flex w-fit rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-medium text-blue-600">
                    {step.tag}
                  </span>

                </motion.article>

              );

            })}

          </div>

        </div>

      </section>


      {/* LEAD TRACKING */}

      <section className="px-6 py-20 md:py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>

            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500">
              Complete visibility
            </p>

            <h2 className="mt-4 text-3xl font-normal leading-tight tracking-[-0.045em] md:text-5xl">
              A lead comes in.
              <br />
              <span className="text-blue-600">
                You stay in the loop.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">
              You do not have to keep calling to ask what happened.
              Whenever the Widwork team updates a lead, its latest
              status is reflected in your partner dashboard. You can
              see where the opportunity stands and what happens next.
            </p>

            <div className="mt-7 space-y-3">

              {[
                "See the current status of every submitted lead",
                "Follow progress as our team contacts the prospect",
                "Check which leads have converted and become eligible for commission",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-600"
                >

                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />

                  {item}

                </div>

              ))}

            </div>

          </div>

          {/* TIMELINE */}

          <div className="rounded-xl border border-blue-100 bg-[#F5F9FF] p-5 md:p-8">

            <div className="mb-7 flex items-center justify-between">

              <div>
                <p className="text-sm font-semibold">Lead progress</p>
                <p className="mt-1 text-xs text-slate-400">
                  Example status timeline
                </p>
              </div>

              <span className="rounded-full bg-blue-100 px-3 py-1.5 text-[10px] font-medium text-blue-700">
                In progress
              </span>

            </div>

            <div className="space-y-0">

              {leadStatuses.map((status, index) => (

                <div
                  key={status.label}
                  className="relative flex gap-4 pb-7 last:pb-0"
                >

                  {index !== leadStatuses.length - 1 && (
                    <div
                      className={`absolute left-[13px] top-7 h-full w-px ${
                        status.state === "done"
                          ? "bg-blue-300"
                          : "bg-blue-100"
                      }`}
                    />
                  )}

                  <div
                    className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      status.state === "done"
                        ? "bg-blue-100 text-blue-700"
                        : status.state === "active"
                        ? "bg-blue-600 text-white ring-4 ring-blue-100"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >

                    {status.state === "done" ? (
                      <CheckCircle2 size={15} />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-current" />
                    )}

                  </div>

                  <div className="pt-0.5">

                    <p
                      className={`text-sm font-medium ${
                        status.state === "upcoming"
                          ? "text-slate-400"
                          : "text-slate-800"
                      }`}
                    >
                      {status.label}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {status.detail}
                    </p>

                  </div>

                  {status.state === "active" && (
                    <span className="ml-auto pt-1 text-[10px] font-medium text-blue-700">
                      Current
                    </span>
                  )}

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* COMMISSION AND PAYOUT */}

      <section
        className="relative isolate overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#123B70] to-[#0B1F3A] px-6 py-20 text-white md:py-24"
        id="commission"
      >

        {/* SUBTLE BLUE GLOW */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-400/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.8fr]">

          <div>

            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-200/70">
              Your effort has value
            </p>

            <h2 className="mt-4 text-3xl font-normal leading-tight tracking-[-0.045em] md:text-5xl">
              Successful deals.
              <br />
              <span className="text-[#93C5FD]">
                Real commissions.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100/70">
              When a lead you referred turns into a successful deal,
              Widwork calculates your commission based on the applicable
              partner agreement. Once approved, the amount is processed
              to your registered bank account.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <div className="flex items-center gap-2 rounded-md border border-white/10 px-4 py-3 text-xs text-blue-100/80">
                <ShieldCheck size={16} className="text-[#93C5FD]" />
                Verified payout details
              </div>

              <div className="flex items-center gap-2 rounded-md border border-white/10 px-4 py-3 text-xs text-blue-100/80">
                <Banknote size={16} className="text-[#93C5FD]" />
                Bank transfer
              </div>

            </div>

          </div>

          {/* COMMISSION JOURNEY */}

          <div className="rounded-xl border border-blue-300/20 bg-blue-950/40 p-6 backdrop-blur-md md:p-8">

            <div className="flex items-center justify-between">

              <p className="text-sm font-medium">Commission journey</p>

              <CircleDollarSign
                size={20}
                className="text-[#93C5FD]"
              />

            </div>

            <div className="mt-7 space-y-4">

              {[
                [
                  "Lead converted",
                  "The referred business deal is won",
                ],
                [
                  "Commission reviewed",
                  "Amount checked against partner terms",
                ],
                [
                  "Payout approved",
                  "Payment details and amount verified",
                ],
                [
                  "Transferred to bank",
                  "Payment sent to your registered account",
                ],
              ].map(([title, detail], index) => (

                <div
                  key={title}
                  className="flex gap-4 rounded-lg border border-blue-300/20 bg-blue-950/30 p-4"
                >

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-400/15 text-xs font-semibold text-blue-200">
                    {index + 1}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-white">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-blue-100/60">
                      {detail}
                    </p>
                  </div>

                </div>

              ))}

            </div>

            <p className="mt-5 text-[10px] leading-5 text-blue-100/50">
              Commission rates, eligibility, approval and payout
              timelines are governed by the applicable Widwork
              partner terms.
            </p>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}

      <section className="relative isolate overflow-hidden px-6 py-20 text-center md:py-24">

        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#EFF7FF] via-white to-white" />

        <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="mx-auto max-w-3xl">

          <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500">
            Start with a connection
          </p>

          <h2 className="mt-4 text-3xl font-normal tracking-[-0.045em] md:text-5xl">
            Know a business that needs a solution?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-500">
            Join Widwork, submit your first lead and follow the
            opportunity from your own dashboard.
          </p>

          <a
            href="/signup"
            className="mt-8 inline-flex items-center gap-6 rounded-md bg-blue-600 px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200/60"
          >
            Get started with Widwork
            <ArrowUpRight size={17} />
          </a>

        </div>

      </section>

    </main>
  );
};

export default HowWidworkWorks;