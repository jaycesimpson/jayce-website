"use client";

import { motion } from "framer-motion";

const orbs = [
  {
    bg: "rgba(130,50,210,0.6)",
    size: "60vw",
    top: "-18%",
    left: "-10%",
    dx: [0, 80, -50, 0],
    dy: [0, 50, 90, 0],
    dur: 30,
  },
  {
    bg: "rgba(30,170,220,0.52)",
    size: "50vw",
    top: "0%",
    right: "-10%",
    dx: [0, -80, 60, 0],
    dy: [0, 80, -40, 0],
    dur: 34,
  },
  {
    bg: "rgba(220,70,110,0.42)",
    size: "55vw",
    bottom: "-22%",
    left: "22%",
    dx: [0, 60, -70, 0],
    dy: [0, -60, -20, 0],
    dur: 28,
  },
  {
    bg: "rgba(50,210,165,0.38)",
    size: "38vw",
    bottom: "8%",
    right: "8%",
    dx: [0, -60, 50, 0],
    dy: [0, -70, 40, 0],
    dur: 26,
  },
  {
    bg: "rgba(220,175,60,0.3)",
    size: "32vw",
    top: "28%",
    left: "12%",
    dx: [0, 50, -40, 0],
    dy: [0, -60, 30, 0],
    dur: 22,
  },
  {
    bg: "rgba(180,80,255,0.25)",
    size: "28vw",
    top: "55%",
    right: "25%",
    dx: [0, -40, 60, 0],
    dy: [0, 50, -30, 0],
    dur: 25,
  },
];

export function Wallpaper() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" style={{ background: "#050508" }}>
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: o.size,
            height: o.size,
            background: o.bg,
            filter: "blur(100px)",
            mixBlendMode: "screen",
            top: o.top,
            left: o.left,
            right: o.right,
            bottom: o.bottom,
          }}
          animate={{ x: o.dx, y: o.dy }}
          transition={{
            duration: o.dur,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Noise texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          mixBlendMode: "overlay",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E")`,
          backgroundSize: "256px",
        }}
      />
    </div>
  );
}
