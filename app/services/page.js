"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, MessageCircle, PlayCircle, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const services = [
  {
    icon: CalendarCheck,
    title: "Booking & Confirmation Automation",
    tag: "confirm",
    body: "The moment someone books a call, they get instant confirmation, a calendar invite, and a reminder sequence timed to actually get them to show up.",
    points: [
      "Instant booking confirmation the second a call is booked",
      "Reminder sequence timed to cut no-shows, not just annoy leads",
      "Reschedules and cancellations handled without your involvement",
    ],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Follow-Up Automation",
    tag: "nurture",
    body: "Interest fades fast. Every lead gets a reply within minutes, then a nurture sequence that adapts based on how they respond, until they book or opt out.",
    points: [
      "First reply sent within minutes of a lead raising their hand",
      "Sequence adapts to what the lead says, not a rigid script",
      "Warm leads get flagged so you know exactly who to call personally",
    ],
  },
  {
    icon: PlayCircle,
    title: "Webinar-to-Close Automation",
    tag: "close",
    body: "From registration to reminder to replay to offer follow-up, every attendee is guided toward a decision without a single manual message from you.",
    points: [
      "Registration and reminder sequence that keeps show-up rates high",
      "Automatic replay delivery for no-shows, with a follow-up nudge",
      "Post-webinar offer sequence that follows up until they decide",
    ],
  },
];

export default function ServicesPage() {
  return (
    <section className="py-24">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-[640px] mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5">
            <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
            Services
          </div>
          <h1 className="text-[32px] md:text-[48px] font-display font-semibold">
            What we build, in detail
          </h1>
          <p className="mt-4 text-ink-mid text-base">
            Three systems that cover the full gap between a lead raising their hand and a client
            paying you. Each one is built around your existing setup — nothing is templated.
          </p>
        </Reveal>

        <div className="flex flex-col gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ borderColor: "#0B8F82" }}
                className="grid md:grid-cols-[auto_1fr] gap-8 bg-navy-2 border border-line rounded-2xl p-8 md:p-10"
              >
                <div className="w-12 h-12 rounded-[10px] bg-teal/[0.08] border border-teal-dim flex items-center justify-center">
                  <s.icon size={22} color="#14F1D9" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="font-mono text-xs text-teal uppercase tracking-widest mb-2">
                    {s.tag}
                  </div>
                  <h2 className="text-2xl font-display font-semibold mb-3">{s.title}</h2>
                  <p className="text-ink-mid text-[15px] leading-relaxed mb-5">{s.body}</p>
                  <ul className="flex flex-col gap-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[14.5px] text-ink-mid">
                        <ArrowRight size={16} color="#14F1D9" className="shrink-0 mt-0.5" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-16 text-center">
          <h2 className="text-2xl font-display font-semibold mb-3">
            Not sure which one you need?
          </h2>
          <p className="text-ink-mid text-base mb-7">
            The audit call tells you exactly where your funnel is leaking, and which system fixes
            it first.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-[26px] py-[13px] rounded-lg text-sm font-semibold bg-teal text-navy-0 hover:shadow-[0_0_24px_rgba(20,241,217,0.45)] hover:-translate-y-px transition-all"
          >
            Book Your Free Audit Call
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
