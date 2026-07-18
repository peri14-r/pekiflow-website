import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line py-10">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-2 text-base font-bold font-display">
            <span className="w-[9px] h-[9px] bg-teal rounded-[2px] shadow-[0_0_12px_#14F1D9]" />
            Pekiflow
          </div>
          <div className="flex gap-6 text-[13px] text-ink-low">
            <Link href="/services" className="hover:text-teal transition-colors">Services</Link>
            <Link href="/case-studies" className="hover:text-teal transition-colors">Results</Link>
            <Link href="/contact" className="hover:text-teal transition-colors">Contact</Link>
          </div>
        </div>
        <div className="text-[12.5px] text-ink-low mt-5 font-mono">
          © 2026 Pekiflow. Automation systems for coaching businesses.
        </div>
      </div>
    </footer>
  );
}
