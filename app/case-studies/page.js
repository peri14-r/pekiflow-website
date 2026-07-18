"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";

export default function CaseStudiesPage() {
  return (
    <section className="py-24">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-[640px] mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5">
            <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
            Results
          </div>
          <h1 className="text-[32px] md:text-[48px] font-display font-semibold">
            Real builds, real numbers — as they land
          </h1>
          <p className="mt-4 text-ink-mid text-base">
            We&apos;d rather show you one real result than ten stock testimonials. Here&apos;s
            what&apos;s actually in motion right now.
          </p>
        </Reveal>

        <Reveal>
          <div className="bg-navy-2 border border-dashed border-line rounded-2xl p-10 md:p-12 max-w-[820px]">
            <div className="flex items-center gap-2 font-mono text-xs text-ink-low uppercase tracking-wide mb-6">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-teal"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              In progress
            </div>
            <h2 className="font-display text-2xl md:text-[26px] font-semibold mb-4">
              A coaching business, going live now
            </h2>
            <p className="text-ink-mid text-[15px] leading-relaxed mb-6">
              Our first client engagement is in active build — a full webinar automation system
              covering registration, WhatsApp nurture, and post-webinar follow-up. Once it&apos;s
              live and the results are in, the full story goes here: the before, the build, and
              the numbers.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-line">
              {["No-show rate", "Reply time", "Show-up rate"].map((label) => (
                <div key={label}>
                  <div className="font-display text-2xl font-bold text-ink-low">—</div>
                  <div className="mt-1.5 text-[13px] text-ink-low">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 text-center max-w-[560px] mx-auto">
          <h2 className="text-2xl font-display font-semibold mb-3">
            Want to be the next result on this page?
          </h2>
          <p className="text-ink-mid text-base mb-7">
            Book an audit call — we&apos;ll show you exactly what a system like this would look
            like for your funnel.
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
