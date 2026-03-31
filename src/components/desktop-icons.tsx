"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Icon definitions                                                    */
/* ------------------------------------------------------------------ */

interface DesktopIconDef {
  id: string;
  label: string;
  top: string;
  left: string;
  icon: string; // filename in /icons/
}

const icons: DesktopIconDef[] = [
  { id: "about", label: "About", top: "18%", left: "10%", icon: "contacts.png" },
  { id: "veyda", label: "Veyda", top: "14%", left: "78%", icon: "safari.png" },
  { id: "timeline", label: "Career", top: "46%", left: "86%", icon: "notes.png" },
  { id: "origin", label: "Origin Story", top: "54%", left: "14%", icon: "books.png" },
  { id: "ai", label: "Ask AI", top: "26%", left: "38%", icon: "siri.png" },
  { id: "projects", label: "Projects", top: "66%", left: "50%", icon: "finder.png" },
];

/* ------------------------------------------------------------------ */
/* Draggable icon component                                            */
/* ------------------------------------------------------------------ */

interface DraggableIconProps {
  icon: DesktopIconDef;
  index: number;
  onOpen: (id: string) => void;
}

function DraggableIcon({ icon, index, onOpen }: DraggableIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragState = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      try { (e.target as HTMLElement).setPointerCapture(e.pointerId); } catch {/* ignore */}
      dragState.current = {
        dragging: true,
        startX: e.clientX,
        startY: e.clientY,
        origX: pos.x,
        origY: pos.y,
        moved: false,
      };
    },
    [pos.x, pos.y]
  );

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const ds = dragState.current;
    if (!ds?.dragging) return;
    const dx = e.clientX - ds.startX;
    const dy = e.clientY - ds.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) ds.moved = true;
    setPos({ x: ds.origX + dx, y: ds.origY + dy });
  }, []);

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      const ds = dragState.current;
      if (!ds) return;
      try { (e.target as HTMLElement).releasePointerCapture(e.pointerId); } catch {/* ignore */}
      if (!ds.moved) onOpen(icon.id);
      dragState.current = null;
    },
    [icon.id, onOpen]
  );

  return (
    <motion.div
      ref={ref}
      className="absolute flex flex-col items-center gap-[6px] cursor-pointer touch-none"
      style={{
        top: icon.top,
        left: icon.left,
        transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px)`,
        zIndex: 5,
      }}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        damping: 28,
        mass: 0.8,
        stiffness: 280,
        delay: 0.2 + index * 0.07,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={() => { if (!dragState.current?.moved) onOpen(icon.id); }}
      whileHover={{ scale: 1.04 }}
    >
      {/* macOS PNG icon */}
      <img
        src={`/icons/${icon.icon}`}
        alt={icon.label}
        width={72}
        height={72}
        draggable={false}
        style={{
          borderRadius: "22.37%",
        }}
      />

      {/* Label */}
      <span
        className="text-white text-center select-none pointer-events-none leading-tight"
        style={{
          fontSize: 11,
          fontWeight: 500,
          textShadow: "0 1px 3px rgba(0,0,0,0.5), 0 0px 1px rgba(0,0,0,0.3)",
          maxWidth: 90,
          letterSpacing: "0.01em",
          background: "rgba(0,0,0,0.25)",
          padding: "1px 4px",
          borderRadius: "3px",
        }}
      >
        {icon.label}
      </span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* DesktopIcons                                                        */
/* ------------------------------------------------------------------ */

interface DesktopIconsProps {
  onOpenWindow: (id: string) => void;
}

export function DesktopIcons({ onOpenWindow }: DesktopIconsProps) {
  return (
    <div className="absolute inset-0 z-[5]">
      {icons.map((icon, i) => (
        <DraggableIcon key={icon.id} icon={icon} index={i} onOpen={onOpenWindow} />
      ))}
    </div>
  );
}
