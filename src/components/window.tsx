"use client";

import { type ReactNode, useState } from "react";
import { useWindowManager } from "@/lib/window-manager";

interface WindowProps {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
  skeleton?: boolean;
  delay?: number;
}

export function Window({
  id,
  title,
  className = "",
  children,
  skeleton = false,
}: WindowProps) {
  const { activeWindowId } = useWindowManager();
  const isActive = activeWindowId === id;
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`
        relative flex flex-col rounded-2xl overflow-hidden
        ${skeleton ? "glass-subtle" : "glass"}
        ${className}
      `}
      style={{
        boxShadow: isActive
          ? "0 24px 80px rgba(0,0,0,0.45), 0 4px 20px rgba(0,0,0,0.3), inset 0 0.5px 0 rgba(255,255,255,0.08)"
          : "0 8px 40px rgba(0,0,0,0.3), 0 2px 10px rgba(0,0,0,0.18)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Specular highlight */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] rounded-2xl"
        style={{
          background:
            "linear-gradient(168deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.012) 28%, transparent 50%)",
        }}
      />

      {/* Edge light refraction */}
      <div
        className="pointer-events-none absolute top-0 left-[8%] right-[8%] z-[2] h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
        }}
      />

      {/* Title bar */}
      <div className="relative z-[3] flex h-[42px] shrink-0 items-center border-b border-white/[0.06] px-4">
        {/* Traffic lights */}
        <div className="flex items-center gap-2">
          {[
            { color: "#FF5F57", sym: "\u00D7", hc: "rgba(80,0,0,0.8)" },
            { color: "#FEBC2E", sym: "\u2212", hc: "rgba(80,50,0,0.8)" },
            { color: "#28C840", sym: "+", hc: "rgba(0,60,10,0.8)" },
          ].map((l, i) => (
            <span
              key={i}
              className="flex h-3 w-3 items-center justify-center rounded-full text-[9px] font-bold leading-none transition-all duration-150"
              style={{
                backgroundColor: hovered ? l.color : "rgba(255,255,255,0.1)",
                color: hovered ? l.hc : "transparent",
              }}
            >
              {l.sym}
            </span>
          ))}
        </div>

        {/* Title */}
        <span
          className={`pointer-events-none absolute inset-0 flex items-center justify-center text-[13px] tracking-wide ${
            skeleton ? "italic text-white/25" : "text-white/45"
          }`}
        >
          {title}
        </span>
      </div>

      {/* Window body */}
      <div
        className="relative z-[3] flex-1 overflow-y-auto"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(255,255,255,0.08) transparent",
        }}
      >
        {children}
      </div>
    </div>
  );
}
