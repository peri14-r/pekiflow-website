"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroText() {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.12 } },
      }}
      className="flex flex-col items-center"
    >
      <motion.div
        variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
        className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5"
      >
        <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
        For coaching businesses
      </motion.div>

      <motion.h1
        variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
        className="font-display font-bold leading-[1.05] max-w-[880px] text-[36px] md:text-[68px]"
      >
        Stop losing clients to{" "}
        <span className="text-teal">manual follow-up.</span>
      </motion.h1>

      <motion.p
        variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
        className="mt-6 text-lg text-ink-mid max-w-[580px]"
      >
        Pekiflow builds the systems that confirm bookings, follow up on WhatsApp, and turn
        webinar attendees into closed clients — automatically, while you coach.
      </motion.p>

      <motion.div
        variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
        className="flex gap-3.5 mt-9 flex-wrap justify-center"
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-[26px] py-[13px] rounded-lg text-sm font-semibold bg-teal text-navy-0 hover:shadow-[0_0_24px_rgba(20,241,217,0.45)] hover:-translate-y-px transition-all"
        >
          Get Your Free Automation Audit
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 px-[26px] py-[13px] rounded-lg text-sm font-semibold border border-line hover:border-teal hover:text-teal transition-all"
        >
          See What We Build
        </Link>
      </motion.div>
    </motion.div>
  );
}
