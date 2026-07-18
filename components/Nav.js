"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Results" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-navy-1/75 backdrop-blur-md border-b border-line">
      <div className="max-w-[1180px] mx-auto flex items-center justify-between px-6 md:px-8 py-[18px]">
        <Link href="/" className="flex items-center gap-2 text-[19px] font-bold font-display">
          <span className="w-[9px] h-[9px] bg-teal rounded-[2px] shadow-[0_0_12px_#14F1D9]" />
          Pekiflow
        </Link>
        <div className="hidden md:flex gap-9 text-sm text-ink-mid">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`transition-colors hover:text-teal ${
                pathname === l.href ? "text-teal" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-[18px] py-[10px] rounded-lg text-[13px] font-semibold bg-teal text-navy-0 hover:shadow-[0_0_24px_rgba(20,241,217,0.45)] hover:-translate-y-px transition-all"
        >
          Book a Call
        </Link>
      </div>
    </nav>
  );
}
