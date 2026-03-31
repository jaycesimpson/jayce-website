"use client";

import { Dock as MagicDock, DockIcon } from "@/components/ui/dock";

/* ------------------------------------------------------------------ */
/* App icon definitions                                                */
/* ------------------------------------------------------------------ */

interface AppDef {
  id: string;
  label: string;
  icon: string; // filename in /icons/
}

const appIcons: AppDef[] = [
  { id: "about", label: "About", icon: "contacts.png" },
  { id: "veyda", label: "Veyda", icon: "safari.png" },
  { id: "timeline", label: "Career", icon: "notes.png" },
  { id: "origin", label: "Origin Story", icon: "books.png" },
  { id: "ai", label: "Ask AI", icon: "siri.png" },
  { id: "projects", label: "Projects", icon: "finder.png" },
];

/* ------------------------------------------------------------------ */
/* Social icon definitions                                             */
/* ------------------------------------------------------------------ */

interface SocialDef {
  label: string;
  href: string;
  svg: React.ReactNode;
}

const socialIcons: SocialDef[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/jaycesimpson",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="none" opacity="0.7">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/jaycesimpson1",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="5" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/jaycesimpson",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="white" opacity="0.7">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Dock                                                                */
/* ------------------------------------------------------------------ */

interface DockBarProps {
  onOpenWindow: (id: string) => void;
}

export function Dock({ onOpenWindow }: DockBarProps) {
  return (
    <div className="fixed bottom-[8px] left-1/2 z-50 -translate-x-1/2">
      <MagicDock
        iconSize={48}
        iconMagnification={72}
        iconDistance={120}
        direction="bottom"
        className="flex h-auto w-max items-end justify-center gap-2 rounded-[20px] p-[6px_8px]"
        style={{
          background: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(50px)",
          WebkitBackdropFilter: "blur(50px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)",
        }}
      >
        {/* App icons */}
        {appIcons.map((app) => (
          <DockIcon
            key={app.id}
            className="flex items-center justify-center cursor-pointer"
            onClick={() => onOpenWindow(app.id)}
          >
            <img
              src={`/icons/${app.icon}`}
              alt={app.label}
              width={48}
              height={48}
              draggable={false}
              style={{ borderRadius: "22.37%" }}
            />
          </DockIcon>
        ))}

        {/* Separator */}
        <div
          className="self-center"
          style={{
            width: 1,
            height: 36,
            background: "rgba(8, 8, 8, 0.2)",
            margin: "0 2px",
          }}
        />

        {/* Social link icons */}
        {socialIcons.map((social) => (
          <DockIcon
            key={social.label}
            className="flex items-center justify-center cursor-pointer"
          >
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center"
            >
              {social.svg}
            </a>
          </DockIcon>
        ))}
      </MagicDock>
    </div>
  );
}
