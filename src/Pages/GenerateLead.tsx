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
      <section className="relative px-6 pb-16 pt-16 md:pb-24 md:pt-24">

        <div className="pointer-events-none absolute -right-32 -top-36 h-[26rem] w-[26rem] rounded-full bg-amber-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-4xl text-center"
          >

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
              <BriefcaseBusiness size={14} className="text-[#D97706]" />
              The Widwork Partner Program
            </div>

            <h1 className="text-4xl font-normal leading-[1.08] tracking-[-0.055em] sm:text-5xl md:text-7xl">
              Your network.
              <br />
              <span className="text-[#D97706]">
                Your opportunity.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-neutral-500 md:text-base">
              Widwork helps you turn business connections into
              opportunities. Share a lead, follow its progress from
              your dashboard, and earn a commission when the deal
              is successfully converted.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">

              <a
                href="/signup"
                className="inline-flex items-center gap-5 rounded-md bg-[#171717] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#D97706]"
              >
                Become a partner
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-5 rounded-md border border-neutral-200 px-6 py-4 text-sm font-medium transition hover:border-neutral-400"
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
            className="mx-auto mt-16 max-w-5xl rounded-xl border border-neutral-200 bg-[#fafafa] p-3 shadow-[0_24px_80px_-45px_rgba(0,0,0,0.28)] md:mt-20 md:p-5"
          >

            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">

              <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#171717] text-white">
                    <LayoutDashboard size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Partner dashboard
                    </p>

                    <p className="text-[11px] text-neutral-400">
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

                <div className="rounded-lg border border-neutral-100 p-4">
                  <p className="text-xs text-neutral-400">
                    Total leads
                  </p>

                  <p className="mt-2 text-3xl tracking-tight">
                    12
                  </p>

                  <p className="mt-1 text-[11px] text-neutral-400">
                    Leads you have submitted
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-100 p-4">
                  <p className="text-xs text-neutral-400">
                    Converted leads
                  </p>

                  <p className="mt-2 text-3xl tracking-tight">
                    04
                  </p>

                  <p className="mt-1 text-[11px] text-green-600">
                    Successfully closed
                  </p>
                </div>

                <div className="rounded-lg border border-neutral-100 p-4">
                  <p className="text-xs text-neutral-400">
                    Commission earned
                  </p>

                  <p className="mt-2 text-3xl tracking-tight">
                    ₹24,000
                  </p>

                  <p className="mt-1 text-[11px] text-neutral-400">
                    Illustrative dashboard data
                  </p>
                </div>

              </div>

              {/* RECENT ACTIVITY */}

              <div className="grid gap-5 border-t border-neutral-100 p-4 md:grid-cols-[1.3fr_0.7fr] md:p-5">

                <div>

                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-medium">
                      Recent lead activity
                    </p>

                    <span className="text-[11px] text-neutral-400">
                      Example
                    </span>
                  </div>

                  <div className="space-y-3">

                    {[
                      [
                        "Aarav Infrastructure",
                        "Infrastructure Development",
                        "In discussion",
                        "bg-amber-50 text-amber-700",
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
                        "bg-blue-50 text-blue-700",
                      ],
                    ].map(([name, service, status, badge]) => (

                      <div
                        key={name}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-neutral-100 px-3 py-3"
                      >

                        <div>
                          <p className="text-xs font-medium">
                            {name}
                          </p>

                          <p className="mt-1 text-[10px] text-neutral-400">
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

                <div className="rounded-lg bg-[#fafafa] p-4">

                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Wallet size={16} className="text-[#D97706]" />
                    Payout overview
                  </div>

                  <p className="mt-5 text-xs text-neutral-400">
                    Available commission
                  </p>

                  <p className="mt-1 text-3xl tracking-tight">
                    ₹8,500
                  </p>

                  <div className="mt-5 flex items-center gap-2 rounded-md border border-neutral-200 bg-white p-3 text-[11px] text-neutral-500">
                    <ShieldCheck size={16} className="shrink-0 text-green-600" />
                    Bank details verified
                  </div>

                  <p className="mt-3 text-[10px] leading-5 text-neutral-400">
                    Sample figures for illustration. Actual earnings
                    depend on approved and converted leads.
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* HOW IT WORKS */}

      <section
        id="how-it-works"
        className="scroll-mt-20 border-y border-neutral-100 bg-[#fafafa] px-6 py-20 md:py-24"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-2xl">

            <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
              Simple process
            </p>

            <h2 className="mt-4 text-3xl font-normal tracking-[-0.045em] md:text-5xl">
              How <span className="text-[#D97706]">Widwork</span> works.
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-500 md:text-base">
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
                  className="group flex min-h-[285px] flex-col rounded-lg border border-neutral-200 bg-white p-5 transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg hover:shadow-neutral-200/40"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs tracking-widest text-neutral-300">
                      {step.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fafafa] text-[#D97706] transition group-hover:bg-amber-50">
                      <Icon size={19} strokeWidth={1.7} />
                    </div>

                  </div>

                  <h3 className="mt-8 text-lg font-medium tracking-tight">
                    {step.title}
                  </h3>

                  <p className="mt-3 flex-1 text-xs leading-6 text-neutral-500">
                    {step.description}
                  </p>

                  <span className="mt-5 inline-flex w-fit rounded-full bg-neutral-50 px-3 py-1.5 text-[10px] font-medium text-neutral-500">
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

            <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
              Complete visibility
            </p>

            <h2 className="mt-4 text-3xl font-normal leading-tight tracking-[-0.045em] md:text-5xl">
              A lead comes in.
              <br />
              <span className="text-[#D97706]">
                You stay in the loop.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-500">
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
                  className="flex items-start gap-3 text-sm text-neutral-600"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#D97706]"
                  />

                  {item}
                </div>

              ))}

            </div>

          </div>

          {/* TIMELINE */}

          <div className="rounded-xl border border-neutral-200 bg-[#fafafa] p-5 md:p-8">

            <div className="mb-7 flex items-center justify-between">

              <div>
                <p className="text-sm font-semibold">
                  Lead progress
                </p>

                <p className="mt-1 text-xs text-neutral-400">
                  Example status timeline
                </p>
              </div>

              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-medium text-amber-700">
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
                          ? "bg-green-300"
                          : "bg-neutral-200"
                      }`}
                    />
                  )}

                  <div
                    className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      status.state === "done"
                        ? "bg-green-100 text-green-700"
                        : status.state === "active"
                        ? "bg-amber-100 text-amber-700 ring-4 ring-amber-50"
                        : "bg-neutral-100 text-neutral-400"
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
                          ? "text-neutral-400"
                          : "text-neutral-800"
                      }`}
                    >
                      {status.label}
                    </p>

                    <p className="mt-1 text-xs text-neutral-400">
                      {status.detail}
                    </p>

                  </div>

                  {status.state === "active" && (
                    <span className="ml-auto pt-1 text-[10px] font-medium text-amber-700">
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
        className="bg-[#171717] px-6 py-20 text-white md:py-24"
        id="commission"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.8fr]">

          <div>

            <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              Your effort has value
            </p>

            <h2 className="mt-4 text-3xl font-normal leading-tight tracking-[-0.045em] md:text-5xl">
              Successful deals.
              <br />
              <span className="text-[#F59E0B]">
                Real commissions.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-400">
              When a lead you referred turns into a successful deal,
              Widwork calculates your commission based on the applicable
              partner agreement. Once approved, the amount is processed
              to your registered bank account.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <div className="flex items-center gap-2 rounded-md border border-white/10 px-4 py-3 text-xs text-neutral-300">
                <ShieldCheck size={16} className="text-[#F59E0B]" />
                Verified payout details
              </div>

              <div className="flex items-center gap-2 rounded-md border border-white/10 px-4 py-3 text-xs text-neutral-300">
                <Banknote size={16} className="text-[#F59E0B]" />
                Bank transfer
              </div>

            </div>

          </div>

          {/* COMMISSION JOURNEY */}

          <div className="rounded-xl border border-white/10 bg-white/[0.05] p-6 md:p-8">

            <div className="flex items-center justify-between">

              <p className="text-sm font-medium">
                Commission journey
              </p>

              <CircleDollarSign
                size={20}
                className="text-[#F59E0B]"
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
                  className="flex gap-4 rounded-lg border border-white/10 bg-black/10 p-4"
                >

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/15 text-xs font-semibold text-[#F59E0B]">
                    {index + 1}
                  </div>

                  <div>

                    <p className="text-sm font-medium">
                      {title}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-neutral-500">
                      {detail}
                    </p>

                  </div>

                </div>

              ))}

            </div>

            <p className="mt-5 text-[10px] leading-5 text-neutral-500">
              Commission rates, eligibility, approval and payout
              timelines are governed by the applicable Widwork
              partner terms.
            </p>

          </div>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="px-6 py-20 text-center md:py-24">

        <div className="mx-auto max-w-3xl">

          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
            Start with a connection
          </p>

          <h2 className="mt-4 text-3xl font-normal tracking-[-0.045em] md:text-5xl">
            Know a business that needs a solution?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-500">
            Join Widwork, submit your first lead and follow the
            opportunity from your own dashboard.
          </p>

          <a
            href="/signup"
            className="mt-8 inline-flex items-center gap-6 rounded-md bg-[#D97706] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#b96505]"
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