"use client";

import { motion } from "framer-motion";
import { useWindowManager } from "@/lib/window-manager";
import { Window } from "@/components/window";
import {
  AboutContent,
  VeydaContent,
  TimelineContent,
  OriginContent,
  AskJayceContent,
  SkeletonProjectsContent,
} from "@/components/windows";

const windowDefs: { id: string; title: string; skeleton?: boolean }[] = [
  { id: "about", title: "About — Jayce Simpson" },
  { id: "veyda", title: "Veyda" },
  { id: "timeline", title: "Career.log" },
  { id: "origin", title: "Origin" },
  { id: "ai", title: "Ask Jayce — AI" },
  { id: "projects", title: "Projects", skeleton: true },
];

function WindowContent({ id }: { id: string }) {
  switch (id) {
    case "about": return <AboutContent />;
    case "veyda": return <VeydaContent />;
    case "timeline": return <TimelineContent />;
    case "origin": return <OriginContent />;
    case "ai": return <AskJayceContent />;
    case "projects": return <SkeletonProjectsContent />;
    default: return null;
  }
}

export function Desktop() {
  const { activeWindowId } = useWindowManager();
  const activeId = activeWindowId ?? "about";

  return (
    <div className="relative z-10 flex h-full w-full items-center justify-center px-6 pb-[72px] pt-[36px]">
      {windowDefs.map((def) => {
        const isActive = def.id === activeId;
        return (
          <motion.div
            key={def.id}
            animate={{
              opacity: isActive ? 1 : 0,
              scale: isActive ? 1 : 0.96,
              y: isActive ? 0 : 14,
            }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center px-6 pb-[72px] pt-[36px]"
            style={{
              pointerEvents: isActive ? "auto" : "none",
              zIndex: isActive ? 1 : 0,
            }}
          >
            <div className="h-full w-full max-w-[780px] max-h-[580px]">
              <Window
                id={def.id}
                title={def.title}
                skeleton={def.skeleton}
                className="!relative !inset-auto w-full h-full"
              >
                <WindowContent id={def.id} />
              </Window>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
