"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Instagram } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Swap this for a real endpoint (Formspree, a Sheet webhook, etc.) when ready.
    const subject = encodeURIComponent(`Audit call request from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`);
    window.location.href = `mailto:hello@pekiflow.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="py-24">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <Reveal className="max-w-[640px] mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-widest mb-5">
            <span className="w-1.5 h-1.5 bg-teal rounded-full shadow-[0_0_8px_#14F1D9]" />
            Contact
          </div>
          <h1 className="text-[32px] md:text-[48px] font-display font-semibold">
            Let&apos;s map your funnel
          </h1>
          <p className="mt-4 text-ink-mid text-base">
            Tell us a bit about your coaching business and where leads seem to go quiet. We&apos;ll
            reply with next steps for a free audit call.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-10">
          <Reveal>
            <div className="flex flex-col gap-6">
              <a
                href="mailto:hello@pekiflow.com"
                className="flex items-center gap-4 bg-navy-2 border border-line rounded-xl p-5 hover:border-teal-dim transition-colors"
              >
                <div className="w-10 h-10 rounded-[10px] bg-teal/[0.08] border border-teal-dim flex items-center justify-center shrink-0">
                  <Mail size={18} color="#14F1D9" />
                </div>
                <div>
                  <div className="text-[15px] font-semibold">Email</div>
                  <div className="text-sm text-ink-mid">hello@pekiflow.com</div>
                </div>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-navy-2 border border-line rounded-xl p-5 hover:border-teal-dim transition-colors"
              >
                <div className="w-10 h-10 rounded-[10px] bg-teal/[0.08] border border-teal-dim flex items-center justify-center shrink-0">
                  <Linkedin size={18} color="#14F1D9" />
                </div>
                <div>
                  <div className="text-[15px] font-semibold">LinkedIn</div>
                  <div className="text-sm text-ink-mid">Message us directly</div>
                </div>
              </a>
              <a
                href="https://instagram.com/peri.automates"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-navy-2 border border-line rounded-xl p-5 hover:border-teal-dim transition-colors"
              >
                <div className="w-10 h-10 rounded-[10px] bg-teal/[0.08] border border-teal-dim flex items-center justify-center shrink-0">
                  <Instagram size={18} color="#14F1D9" />
                </div>
                <div>
                  <div className="text-[15px] font-semibold">Instagram</div>
                  <div className="text-sm text-ink-mid">@peri.automates</div>
                </div>
              </a>

              <div className="bg-navy-2 border border-dashed border-line rounded-xl p-5 text-[13px] text-ink-low font-mono leading-relaxed">
                Prefer to pick a slot directly? Swap this block for a Cal.com or Calendly embed
                once you&apos;ve got a booking link.
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-navy-2 border border-teal-dim rounded-2xl p-10 h-full flex flex-col justify-center items-start"
              >
                <h2 className="text-xl font-display font-semibold mb-2">
                  Your email app should be open
                </h2>
                <p className="text-ink-mid text-[15px]">
                  Finish sending from there and we&apos;ll reply with next steps.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-navy-2 border border-line rounded-2xl p-8 md:p-10 flex flex-col gap-5"
              >
                <div>
                  <label className="text-[13px] text-ink-mid mb-2 block">Name</label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-navy-1 border border-line rounded-lg px-4 py-3 text-[15px] text-ink-hi outline-none focus:border-teal transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[13px] text-ink-mid mb-2 block">Email</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@yourcoachingbrand.com"
                    className="w-full bg-navy-1 border border-line rounded-lg px-4 py-3 text-[15px] text-ink-hi outline-none focus:border-teal transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[13px] text-ink-mid mb-2 block">
                    Where are leads going quiet?
                  </label>
                  <textarea
                    required
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="e.g. bookings come in but half never show up..."
                    className="w-full bg-navy-1 border border-line rounded-lg px-4 py-3 text-[15px] text-ink-hi outline-none focus:border-teal transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 px-[26px] py-[13px] rounded-lg text-sm font-semibold bg-teal text-navy-0 hover:shadow-[0_0_24px_rgba(20,241,217,0.45)] hover:-translate-y-px transition-all"
                >
                  Request Your Free Audit Call
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
