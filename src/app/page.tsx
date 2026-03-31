"use client";

import { useState } from "react";
import { Wallpaper } from "@/components/wallpaper";
import { MenuBar } from "@/components/menu-bar";
import { DesktopIcons } from "@/components/desktop-icons";
import { ModalWindow } from "@/components/modal-window";
import { Dock } from "@/components/dock";
import {
  AboutContent,
  VeydaContent,
  TimelineContent,
  OriginContent,
  AskJayceContent,
  SkeletonProjectsContent,
} from "@/components/windows";

/* ------------------------------------------------------------------ */
/* Window definitions                                                  */
/* ------------------------------------------------------------------ */

const windowDefs: { id: string; title: string; skeleton?: boolean }[] = [
  { id: "about", title: "About — Jayce Simpson" },
  { id: "veyda", title: "Veyda" },
  { id: "timeline", title: "Career.log" },
  { id: "origin", title: "Origin Story" },
  { id: "ai", title: "Ask Jayce — AI" },
  { id: "projects", title: "Projects", skeleton: true },
];

function WindowContent({ id }: { id: string }) {
  switch (id) {
    case "about":
      return <AboutContent />;
    case "veyda":
      return <VeydaContent />;
    case "timeline":
      return <TimelineContent />;
    case "origin":
      return <OriginContent />;
    case "ai":
      return <AskJayceContent />;
    case "projects":
      return <SkeletonProjectsContent />;
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* Home page                                                           */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const openWindow = (id: string) => {
    setActiveModal(id);
  };

  const closeWindow = () => {
    setActiveModal(null);
  };

  const activeDef = windowDefs.find((d) => d.id === activeModal);

  return (
    <div className="relative h-screen w-screen select-none overflow-hidden">
      <Wallpaper />

      {/* Progressive blur at bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1]" style={{ height: "30%" }}>
        <div className="absolute inset-0" style={{ backdropFilter: "blur(1px)", WebkitBackdropFilter: "blur(1px)", mask: "linear-gradient(to bottom, transparent 0%, black 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 100%)" }} />
        <div className="absolute inset-0" style={{ backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", mask: "linear-gradient(to bottom, transparent 33%, black 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 33%, black 100%)" }} />
        <div className="absolute inset-0" style={{ backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", mask: "linear-gradient(to bottom, transparent 66%, black 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 66%, black 100%)" }} />
      </div>

      {/* Noise texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-30"
        style={{
          mixBlendMode: "overlay",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundSize: "256px",
        }}
      />

      <MenuBar />

      <div className={activeModal ? "pointer-events-none opacity-0 transition-opacity duration-200" : "transition-opacity duration-200"}>
        <DesktopIcons onOpenWindow={openWindow} />
      </div>

      {/* Modal overlay */}
      {activeDef && (
        <ModalWindow
          id={activeDef.id}
          title={activeDef.title}
          isOpen={true}
          onClose={closeWindow}
          skeleton={activeDef.skeleton}
        >
          <WindowContent id={activeDef.id} />
        </ModalWindow>
      )}

      <Dock onOpenWindow={openWindow} />
    </div>
  );
}
