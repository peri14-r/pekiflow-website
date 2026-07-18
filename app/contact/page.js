"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Instagram } from "lucide-react";
import Reveal from "@/components/Reveal";
import Cal, { getCalApi } from "@calcom/embed-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({});
      cal("ui", {
        theme: "dark",
        styles: { branding: { brandColor: "#14F1D9" } },
        hideEventTypeDetails: false,
        layout: "month_view"
      });
    })();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const res = await fetch("https://n8n-j8ws.onrender.com/webhook-test/discovery-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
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
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-10">
              {/* Cal.com Embed */}
              <div className="bg-navy-2 border border-line rounded-2xl p-4 md:p-6 w-full">
                <h2 className="text-xl font-display font-semibold mb-6 text-center text-ink-hi">
                  Pick a time that works for you
                </h2>
                <div className="w-full overflow-hidden">
                  <Cal
                    calLink="peri-ylfpqa/discovery-cal-1"
                    style={{ width: "100%", height: "100%", minHeight: "560px", overflow: "scroll" }}
                    config={{ layout: "month_view", theme: "dark" }}
                  />
                </div>
              </div>

              {/* Contact Form */}
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-navy-2 border border-teal-dim rounded-2xl p-10 flex flex-col justify-center items-start text-center"
                >
                  <h2 className="text-xl font-display font-semibold mb-2 text-teal w-full">
                    Success!
                  </h2>
                  <p className="text-ink-mid text-[15px] w-full">
                    Your audit call is being booked! Check your inbox in 2 minutes.
                  </p>
                </motion.div>
              ) : status === "error" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-navy-2 border border-red-500/50 rounded-2xl p-10 flex flex-col justify-center items-start text-center"
                >
                  <h2 className="text-xl font-display font-semibold mb-2 text-red-400 w-full">
                    Error
                  </h2>
                  <p className="text-ink-mid text-[15px] w-full">
                    Something went wrong. Please email us at hello@pekiflow.com
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm font-medium text-teal hover:underline mx-auto block"
                  >
                    Try again
                  </button>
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
                      disabled={status === "loading"}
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
                      disabled={status === "loading"}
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
                      disabled={status === "loading"}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={`mt-2 inline-flex items-center justify-center gap-2 px-[26px] py-[13px] rounded-lg text-sm font-semibold bg-teal text-navy-0 transition-all ${
                      status === "loading"
                        ? "opacity-70 cursor-not-allowed"
                        : "hover:shadow-[0_0_24px_rgba(20,241,217,0.45)] hover:-translate-y-px"
                    }`}
                  >
                    {status === "loading" ? "Submitting..." : "Request Your Free Audit Call"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
