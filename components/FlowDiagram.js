"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: 20, w: 120, label: "lead", title: "New sign-up" },
  { x: 260, w: 160, label: "confirm", title: "Booking locked in" },
  { x: 540, w: 140, label: "nurture", title: "Shows up ready" },
  { x: 800, w: 110, label: "close", title: "Client won" },
];

const paths = [
  { d: "M 140 90 H 260", delay: 0 },
  { d: "M 420 90 H 540", delay: 0.8 },
  { d: "M 680 90 H 800", delay: 1.6 },
];

export default function FlowDiagram() {
  return (
    <svg
      className="w-full h-auto block"
      viewBox="0 0 920 180"
      xmlns="http://www.w3.org/2000/svg"
    >
      {paths.map((p, i) => (
        <g key={i}>
          <path d={p.d} stroke="#0B8F82" strokeWidth="1.5" fill="none" />
          <motion.path
            d={p.d}
            stroke="#14F1D9"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="6 10"
            animate={{ strokeDashoffset: [0, -32] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: p.delay }}
          />
        </g>
      ))}
      {nodes.map((n, i) => (
        <motion.g
          key={n.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 * i }}
        >
          <rect
            x={n.x}
            y="55"
            width={n.w}
            height="70"
            rx="10"
            fill="#10162A"
            stroke="#1E2740"
          />
          <circle
            cx={n.x + 22}
            cy="75"
            r="4"
            fill="#14F1D9"
            style={{ filter: "drop-shadow(0 0 6px #14F1D9)" }}
          />
          <text x={n.x + 35} y="79" fontFamily="var(--font-jbmono)" fontSize="12" fill="#A9B2C4">
            {n.label}
          </text>
          <text
            x={n.x + 15}
            y="102"
            fontFamily="var(--font-space)"
            fontSize="15"
            fontWeight="600"
            fill="#E8ECF4"
          >
            {n.title}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}
