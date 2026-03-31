"use client";

import { type ReactNode, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ModalWindowProps {
  id: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  skeleton?: boolean;
}

export function ModalWindow({
  title,
  isOpen,
  onClose,
  children,
  skeleton = false,
}: ModalWindowProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80"
            onClick={onClose}
          />

          {/* Window container */}
          <motion.div
            className="relative flex flex-col overflow-hidden"
            style={{
              width: "min(760px, 92vw)",
              height: "72vh",
              borderRadius: "0.75rem",
              background: skeleton ? "rgba(30, 30, 30, 0.92)" : "rgba(30, 30, 30, 0.95)",
              backdropFilter: "blur(50px) saturate(120%)",
              WebkitBackdropFilter: "blur(50px) saturate(120%)",
              boxShadow:
                "0 33px 81px rgba(0, 0, 0, 0.31), inset 0 0 0 0.9px rgba(255,255,255,0.12), 0 0 0 1px rgba(0,0,0,0.3)",
            }}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >

            {/* Title bar */}
            <div className="relative flex h-[40px] shrink-0 items-center border-b border-white/[0.06]" style={{ padding: "0 0.75rem" }}>
              {/* Traffic lights */}
              <div className="flex items-center" style={{ gap: "9.6px" }}>
                {[
                  { color: "#ff5f56", border: "#e0443e", sym: "\u00D7", hc: "rgba(80,0,0,0.8)" },
                  { color: "#ffbd2e", border: "#dea123", sym: "\u2212", hc: "rgba(80,50,0,0.8)" },
                  { color: "#27c93f", border: "#1aab29", sym: "+", hc: "rgba(0,60,10,0.8)" },
                ].map((l, i) => (
                  <span
                    key={i}
                    className="flex items-center justify-center rounded-full text-[9px] font-bold leading-none transition-all duration-150 cursor-pointer"
                    style={{
                      width: "12.8px",
                      height: "12.8px",
                      backgroundColor: hovered
                        ? l.color
                        : "hsla(0, 0%, 100%, 0.3)",
                      boxShadow: hovered
                        ? `0 0 0 0.5px ${l.border}`
                        : "0 0 0 0.5px rgba(255,255,255,0.15)",
                      color: hovered ? l.hc : "transparent",
                    }}
                    onClick={i === 0 ? onClose : undefined}
                  >
                    {l.sym}
                  </span>
                ))}
              </div>

              {/* Title */}
              <span
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                style={{
                  fontSize: "13px",
                  fontWeight: 400,
                  color: skeleton ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.85)",
                  fontStyle: skeleton ? "italic" : "normal",
                }}
              >
                {title}
              </span>
            </div>

            {/* Window body */}
            <div
              className="relative flex-1 overflow-y-auto"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(255,255,255,0.08) transparent",
              }}
            >
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
