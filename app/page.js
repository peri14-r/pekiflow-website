"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, MessageCircle, PlayCircle, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import FlowDiagram from "@/components/FlowDiagram";
import HeroText from "@/components/HeroText";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pt-24 pb-16">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8 flex flex-col items-center text-center">
          <HeroText />
          <Reveal delay={0.3} className="w-full max-w-[920px] mt-20">
            <FlowDiagram />
          </Reveal>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <Reveal className="max-w-[640px] mx-auto text-center mb-14">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5 justify-center">
              <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
              The real cost
            </div>
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold">
              Every manual step is a client walking away
            </h2>
            <p className="mt-3.5 text-ink-mid text-base">
              Coaches don&apos;t lose clients because the offer is wrong. They lose them in the
              gap between &ldquo;interested&rdquo; and &ldquo;showed up.&rdquo;
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { stat: "30–50%", label: "of booked calls no-show when confirmation is left to a manual reminder." },
              { stat: "< 5 min", label: "is the window where a WhatsApp follow-up actually gets a reply — most coaches respond hours later." },
              { stat: "Days", label: "lost each week chasing leads by hand instead of running the next webinar." },
            ].map((item, i) => (
              <Reveal key={item.stat} delay={i * 0.1}>
                <div className="bg-navy-2 border border-line rounded-2xl p-8 h-full">
                  <div className="font-display text-4xl font-bold text-teal">{item.stat}</div>
                  <div className="mt-2.5 text-[15px] text-ink-mid">{item.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 border-t border-line" id="services">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <Reveal className="max-w-[640px] mb-14">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5">
              <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
              What we build
            </div>
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold">
              Three systems, one outcome: fewer leads slip through
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: CalendarCheck,
                title: "Booking & Confirmation Automation",
                body: "Every booking is instantly confirmed, added to your calendar, and reminded — so no-shows drop and your calendar stays clean without you touching it.",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp Follow-Up Automation",
                body: "The moment someone shows interest, they get a reply — nurtured with the right message at the right time until they book or buy.",
              },
              {
                icon: PlayCircle,
                title: "Webinar-to-Close Automation",
                body: "From registration to reminder to post-webinar follow-up, attendees are guided all the way to a buying decision — without a single manual message.",
              },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4, borderColor: "#0B8F82" }}
                  className="bg-gradient-to-b from-navy-2 to-navy-1 border border-line rounded-2xl p-8 h-full"
                >
                  <div className="w-11 h-11 rounded-[10px] bg-teal/[0.08] border border-teal-dim flex items-center justify-center mb-6">
                    <s.icon size={20} color="#14F1D9" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-[19px] font-display font-semibold mb-2.5">{s.title}</h3>
                  <p className="text-[14.5px] text-ink-mid leading-relaxed">{s.body}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 border-t border-line" id="process">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <Reveal className="max-w-[640px] mx-auto text-center mb-14">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5 justify-center">
              <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
              How it works
            </div>
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold">
              From audit to live system in three steps
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-9 md:gap-0 relative">
            {[
              { num: "01", title: "Audit", body: "We map exactly where your leads and bookings currently fall through the cracks — no guesswork, just your real funnel." },
              { num: "02", title: "Build", body: "We build the automation system around your existing tools, tailored to how your coaching business actually runs." },
              { num: "03", title: "Launch", body: "Your system goes live, gets tested against real leads, and keeps working quietly in the background from day one." },
            ].map((step, i) => (
              <Reveal key={step.num} delay={i * 0.12} className="relative px-0 md:px-6 first:pl-0 last:pr-0">
                {i > 0 && (
                  <div className="hidden md:block absolute top-[9px] -left-[12%] w-[24%] h-px bg-gradient-to-r from-line to-teal-dim" />
                )}
                <span className="font-mono text-[13px] text-teal mb-4 block">{step.num}</span>
                <h3 className="text-xl font-display font-semibold mb-2.5">{step.title}</h3>
                <p className="text-ink-mid text-[14.5px]">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-24 border-t border-line" id="why">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-14 md:gap-16 items-start">
          <Reveal>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5">
              <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
              Why Pekiflow
            </div>
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold">
              Built like an engineer, sold like an outcome
            </h2>
            <p className="mt-3.5 text-ink-mid text-base">
              We&apos;re not a course reseller repackaging templates. Every system is engineered
              specifically for your funnel, by someone who builds production software for a
              living.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-7">
            {[
              { title: "Engineering-grade builds", body: "Systems built with the same rigor as production software, not a stitched-together template." },
              { title: "Done-for-you, start to finish", body: "You don't touch a single workflow. We audit, build, test, and hand you a live system." },
              { title: "Outcome-focused, always", body: "We talk in booked calls and closed clients — not tools, dashboards, or jargon." },
              { title: "Fast turnaround", body: "Most systems are live within days, not the weeks a full agency retainer takes." },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-[22px] h-[22px] shrink-0 rounded-[6px] bg-teal/10 border border-teal-dim flex items-center justify-center mt-0.5">
                  <Check size={12} color="#14F1D9" strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="text-[16px] font-semibold mb-1">{item.title}</h4>
                  <p className="text-ink-mid text-[14.5px]">{item.body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* PROOF */}
      <section className="py-24 border-t border-line" id="proof">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <Reveal className="max-w-[640px] mx-auto text-center mb-14">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5 justify-center">
              <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
              Results
            </div>
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold">
              Proof, in progress
            </h2>
          </Reveal>
          <Reveal className="max-w-[720px] mx-auto">
            <div className="bg-navy-2 border border-dashed border-line rounded-2xl p-10 md:p-12 flex flex-col items-start gap-5">
              <div className="flex items-center gap-2 font-mono text-xs text-ink-low uppercase tracking-wide">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-teal"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
                Case study incoming
              </div>
              <p className="font-display text-xl md:text-[22px] font-medium text-ink-mid leading-relaxed">
                &ldquo;We&apos;re mid-build with our first coaching client. Their story — and the
                numbers behind it — lands here once their system is live.&rdquo;
              </p>
              <div className="text-sm text-ink-low">— Reserved for our first published result</div>
              <Link
                href="/case-studies"
                className="text-sm text-teal hover:underline underline-offset-4"
              >
                See the full results page →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 md:py-32 text-center border-t border-line">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <Reveal>
            <h2 className="text-[30px] md:text-[48px] font-display font-semibold max-w-[640px] mx-auto">
              Ready to stop chasing leads by hand?
            </h2>
            <p className="mt-4.5 text-ink-mid text-base">
              Book a free audit call. We&apos;ll map your funnel and show you exactly what to
              automate first.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-8 px-[26px] py-[13px] rounded-lg text-sm font-semibold bg-teal text-navy-0 hover:shadow-[0_0_24px_rgba(20,241,217,0.45)] hover:-translate-y-px transition-all"
            >
              Book Your Free Audit Call
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
