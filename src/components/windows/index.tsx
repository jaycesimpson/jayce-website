"use client"

/* ------------------------------------------------------------------ */
/*  macOS Dark-Mode App Replicas                                       */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  1. AboutContent — macOS Contacts.app                               */
/* ------------------------------------------------------------------ */

const contactFields = [
  { label: "work", value: "CEO, Veyda", type: "text" },
  { label: "work", value: "Digital Media Officer, City of West Hollywood", type: "text" },
  { label: "agency", value: "Founder, Modern Weird", type: "text" },
  { label: "email", value: "jayce@jaycesimpson.com", type: "link", href: "mailto:jayce@jaycesimpson.com" },
  { label: "social", value: "linkedin.com/in/jaycesimpson", type: "link", href: "https://linkedin.com/in/jaycesimpson" },
  { label: "social", value: "@jaycesimpson1", type: "link", href: "https://instagram.com/jaycesimpson1" },
  { label: "location", value: "Los Angeles, CA", type: "text" },
] as const

const contactGroups = [
  { name: "All Contacts", selected: false },
  { name: "Veyda", selected: true },
  { name: "WeHo", selected: false },
  { name: "Modern Weird", selected: false },
] as const

export function AboutContent() {
  return (
    <div className="flex h-full" style={{ fontFamily: "inherit" }}>
      {/* Left sidebar — Groups */}
      <div
        className="flex flex-col shrink-0 overflow-y-auto"
        style={{
          width: 180,
          backgroundColor: "#252525",
          borderRight: "0.5px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="px-3 pt-3 pb-1.5"
          style={{ fontSize: 11, fontWeight: 600, color: "#8e8e93", letterSpacing: "0.05em", textTransform: "uppercase" }}
        >
          Groups
        </div>
        {contactGroups.map((g) => (
          <div
            key={g.name}
            className="flex items-center gap-2 px-3 py-1 mx-1.5 rounded"
            style={{
              fontSize: 13,
              color: g.selected ? "#fff" : "#e0e0e0",
              backgroundColor: g.selected ? "#0A84FF" : "transparent",
              cursor: "default",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="9" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 19c0-3.3 2.7-6 6-6h2c3.3 0 6 2.7 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M18 13.5c2.2.5 4 2.5 4 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {g.name}
          </div>
        ))}
      </div>

      {/* Middle column — Contact list */}
      <div
        className="flex flex-col shrink-0 overflow-y-auto"
        style={{
          width: 200,
          backgroundColor: "#2d2d2d",
          borderRight: "0.5px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="px-3 pt-2.5 pb-1.5"
          style={{ fontSize: 11, color: "#8e8e93" }}
        >
          1 Contact
        </div>
        <div
          className="flex items-center gap-2 px-3 py-1.5 mx-1.5 rounded"
          style={{ backgroundColor: "#0A84FF", color: "#fff", fontSize: 13, cursor: "default" }}
        >
          <div
            className="flex items-center justify-center rounded-full shrink-0"
            style={{ width: 24, height: 24, backgroundColor: "rgba(255,255,255,0.2)", fontSize: 10, fontWeight: 600 }}
          >
            JS
          </div>
          Jayce Simpson
        </div>
      </div>

      {/* Right panel — Contact card */}
      <div
        className="flex-1 overflow-y-auto p-6"
        style={{ backgroundColor: "#1e1e1e" }}
      >
        <div className="flex flex-col items-center mb-5">
          {/* Avatar */}
          <div
            className="flex items-center justify-center rounded-full mb-3"
            style={{ width: 80, height: 80, backgroundColor: "#3a3a3a", fontSize: 24, fontWeight: 600, color: "#fff" }}
          >
            JS
          </div>
          <div style={{ fontSize: 20, fontWeight: 600, color: "#fff" }}>Jayce Simpson</div>
          <div style={{ fontSize: 13, color: "#8e8e93", marginTop: 2 }}>CEO &middot; Builder &middot; Strategist</div>
        </div>

        {/* Fields */}
        <div className="flex flex-col" style={{ maxWidth: 440, margin: "0 auto" }}>
          {contactFields.map((f, i) => (
            <div
              key={`${f.label}-${i}`}
              className="flex items-baseline gap-3 py-2"
              style={{
                borderBottom: i < contactFields.length - 1 ? "0.5px solid rgba(255,255,255,0.08)" : undefined,
              }}
            >
              <span
                className="shrink-0 text-right"
                style={{ width: 70, fontSize: 11, color: "#8e8e93" }}
              >
                {f.label}
              </span>
              {f.type === "link" ? (
                <a
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 13, color: "#0A84FF", textDecoration: "none" }}
                  className="hover:underline"
                >
                  {f.value}
                </a>
              ) : (
                <span style={{ fontSize: 13, color: "#e0e0e0" }}>{f.value}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  2. VeydaContent — macOS Safari.app                                 */
/* ------------------------------------------------------------------ */

export function VeydaContent() {
  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: "#1e1e1e" }}>
      {/* Tab bar */}
      <div
        className="flex items-center shrink-0"
        style={{ height: 36, backgroundColor: "#2b2b2b", borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}
      >
        <div
          className="flex items-center gap-2 px-3 h-full"
          style={{ backgroundColor: "#3a3a3a", fontSize: 12, color: "#e0e0e0", maxWidth: 240, borderRight: "0.5px solid rgba(255,255,255,0.08)" }}
        >
          <span
            className="shrink-0 rounded-full"
            style={{ width: 8, height: 8, backgroundColor: "#34C759" }}
          />
          <span className="truncate flex-1">Veyda — The Future of Integrative Health</span>
          <button className="shrink-0 opacity-0 hover:opacity-100 transition-opacity" style={{ color: "#8e8e93", fontSize: 14, lineHeight: 1 }}>&times;</button>
        </div>
        <div className="flex-1" />
        <button className="px-3" style={{ color: "#8e8e93", fontSize: 18, lineHeight: 1 }}>+</button>
      </div>

      {/* URL bar */}
      <div
        className="flex items-center gap-3 px-3 shrink-0"
        style={{ height: 44, backgroundColor: "#2b2b2b", borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}
      >
        {/* Nav buttons */}
        <div className="flex items-center gap-1">
          <button style={{ color: "#555", fontSize: 16 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button style={{ color: "#555", fontSize: 16 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>

        {/* URL field */}
        <div
          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg px-3"
          style={{ height: 28, backgroundColor: "#1a1a1a", border: "0.5px solid rgba(255,255,255,0.1)" }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ color: "#8e8e93" }}>
            <rect x="5" y="10" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M8 10V7a4 4 0 018 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span style={{ fontSize: 12, color: "#8e8e93" }}>veyda.com</span>
        </div>

        {/* Share button */}
        <button style={{ color: "#8e8e93" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 3v12M12 3l4 4M12 3L8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>
      </div>

      {/* Content area — mock website */}
      <div className="flex-1 overflow-y-auto">
        {/* Hero */}
        <div
          className="flex flex-col items-center justify-center px-6 py-12"
          style={{
            background: "linear-gradient(135deg, #0d4f4f 0%, #1a7a6e 40%, #2aa89a 100%)",
            minHeight: 200,
          }}
        >
          <div style={{ fontSize: 36, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>Veyda</div>
          <div style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginTop: 8 }}>The future of integrative health</div>
          <div
            className="flex items-center gap-2 mt-4 px-3 py-1 rounded-full"
            style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
          >
            <span className="rounded-full" style={{ width: 6, height: 6, backgroundColor: "#34C759" }} />
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.9)" }}>Pre-Launch &middot; Coming to Los Angeles</span>
          </div>
        </div>

        {/* Description */}
        <div className="px-8 py-8" style={{ backgroundColor: "#1a1a1a" }}>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "#ccc", maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
            A tech-enabled platform built on five pillars of personalized, medically-backed wellness.
            Born from personal crisis. Built on the conviction that health shouldn&apos;t require a PhD to navigate.
            First flagship health club launching in Los Angeles.
          </p>

          {/* Five pillar cards */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {["01", "02", "03", "04", "05"].map((n) => (
              <div
                key={n}
                className="flex items-center justify-center rounded-lg"
                style={{
                  width: 64,
                  height: 64,
                  backgroundColor: "#2d2d2d",
                  border: "0.5px solid rgba(255,255,255,0.1)",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#2aa89a",
                }}
              >
                {n}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  3. TimelineContent — macOS Notes.app (Career note)                 */
/* ------------------------------------------------------------------ */

const notesFolders = [
  { name: "All Notes", icon: "note" },
  { name: "Career", icon: "folder" },
  { name: "Personal", icon: "folder" },
  { name: "Ideas", icon: "folder" },
] as const

const notesList = [
  { title: "Career Timeline", preview: "2024 — Present: Veyda — CEO...", date: "Mar 2026" },
  { title: "Origin Story", preview: "I found my mom minutes before...", date: "Mar 2026" },
  { title: "Veyda Vision", preview: "Five-pillar integrative health...", date: "Feb 2026" },
  { title: "Modern Weird", preview: "A digital agency for the ones...", date: "Jan 2026" },
] as const

function NotesSidebar({ selectedFolder }: { selectedFolder: string }) {
  return (
    <div
      className="flex flex-col shrink-0 overflow-y-auto"
      style={{
        width: 160,
        backgroundColor: "#252525",
        borderRight: "0.5px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        className="px-3 pt-3 pb-1.5"
        style={{ fontSize: 11, fontWeight: 600, color: "#8e8e93", letterSpacing: "0.05em", textTransform: "uppercase" }}
      >
        iCloud
      </div>
      {notesFolders.map((f) => (
        <div
          key={f.name}
          className="flex items-center gap-2 px-3 py-1 mx-1.5 rounded"
          style={{
            fontSize: 13,
            color: f.name === selectedFolder ? "#fff" : "#e0e0e0",
            backgroundColor: f.name === selectedFolder ? "#0A84FF" : "transparent",
            cursor: "default",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: f.name === selectedFolder ? "#fff" : "#FFD60A" }}>
            {f.icon === "note" ? (
              <><rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M8 7h8M8 11h8M8 15h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>
            ) : (
              <><path d="M2 8a2 2 0 012-2h4l2 2h10a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8z" stroke="currentColor" strokeWidth="1.5"/></>
            )}
          </svg>
          {f.name}
        </div>
      ))}
    </div>
  )
}

function NotesMiddleColumn({ selectedNote }: { selectedNote: string }) {
  return (
    <div
      className="flex flex-col shrink-0 overflow-y-auto"
      style={{
        width: 220,
        backgroundColor: "#2d2d2d",
        borderRight: "0.5px solid rgba(255,255,255,0.08)",
      }}
    >
      {notesList.map((n) => (
        <div
          key={n.title}
          className="flex flex-col px-3 py-2"
          style={{
            backgroundColor: n.title === selectedNote ? "#3a3a3a" : "transparent",
            borderBottom: "0.5px solid rgba(255,255,255,0.06)",
            cursor: "default",
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 600, color: "#e0e0e0" }}>{n.title}</div>
          <div style={{ fontSize: 11, color: "#8e8e93", marginTop: 1 }}>{n.date}</div>
          <div className="truncate" style={{ fontSize: 12, color: "#8e8e93", marginTop: 1 }}>{n.preview}</div>
        </div>
      ))}
    </div>
  )
}

export function TimelineContent() {
  return (
    <div className="flex h-full" style={{ fontFamily: "inherit" }}>
      <NotesSidebar selectedFolder="All Notes" />
      <NotesMiddleColumn selectedNote="Career Timeline" />

      {/* Right panel — Note content */}
      <div
        className="flex-1 overflow-y-auto p-6"
        style={{ backgroundColor: "#1e1e1e" }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>Career Timeline</div>
        <div style={{ fontSize: 11, color: "#8e8e93", marginTop: 4, marginBottom: 20 }}>March 2026</div>

        <div className="flex flex-col gap-5" style={{ fontSize: 13, lineHeight: 1.7, color: "#e0e0e0" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>2024 &mdash; Present</div>
            <div><strong>Veyda &mdash; CEO</strong></div>
            <div style={{ color: "#8e8e93" }}>
              Tech-enabled integrative health platform. Five-pillar approach to personalized, medically-backed wellness.
              Progressed from VP to President to CEO. Building first flagship health club in Los Angeles.
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>2017 &mdash; Present</div>
            <div><strong>City of West Hollywood &mdash; Digital Media Officer</strong></div>
            <div style={{ color: "#8e8e93" }}>
              Leading digital media for the City. 4x AFSCME board member. Overseeing digital strategy,
              communications, and technology for a city of 200+ employees and 35,000+ residents.
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>2021 &mdash; 2023</div>
            <div><strong>Modern Weird / Monarch / Noble 33</strong></div>
            <div style={{ color: "#8e8e93" }}>
              Brand strategy, marketing, digital strategy, and tech architecture for hospitality and lifestyle brands.
              Founded Modern Weird as a digital agency for the ones who know.
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>2015 &mdash; 2017</div>
            <div><strong>Voyce App &mdash; Co-Founder</strong></div>
            <div style={{ color: "#8e8e93" }}>
              Co-founded in Beverly Hills. Funded by the Gores family at age 19. Social communication platform.
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>2014 &mdash; 2020</div>
            <div><strong>Vection Group &mdash; CPO</strong></div>
            <div style={{ color: "#8e8e93" }}>
              iOS-era startup. Co-founded with dad. Product and technology leadership.
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>~1996</div>
            <div><strong>init</strong></div>
            <div style={{ color: "#8e8e93" }}>
              SLO County, CA. Curiosity initialized. Grew up in a family where tech was the dinner conversation.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  4. OriginContent — macOS Notes.app (Origin note)                   */
/* ------------------------------------------------------------------ */

export function OriginContent() {
  return (
    <div className="flex h-full" style={{ fontFamily: "inherit" }}>
      <NotesSidebar selectedFolder="All Notes" />
      <NotesMiddleColumn selectedNote="Origin Story" />

      {/* Right panel — Note content */}
      <div
        className="flex-1 overflow-y-auto p-6"
        style={{ backgroundColor: "#1e1e1e" }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>Origin Story</div>
        <div style={{ fontSize: 11, color: "#8e8e93", marginTop: 4, marginBottom: 20 }}>2026</div>

        <div className="flex flex-col gap-4" style={{ fontSize: 13, lineHeight: 1.8, color: "#e0e0e0" }}>
          <p>
            I found my mom minutes before she would have died.{" "}
            <strong style={{ color: "#fff" }}>Cerebral aneurysm</strong>.
            Severity 4 of 4. She wasn&apos;t expected to survive.
          </p>

          <p>
            I handled <strong style={{ color: "#fff" }}>everything</strong> &mdash;
            insurance, care coordination, every decision &mdash; while my own life was falling apart.
            Navigating a system that felt actively hostile to the people inside it.
            No one tells you how to do any of this. You just figure it out or you don&apos;t.
          </p>

          <p>
            She&apos;s <strong style={{ color: "#fff" }}>95% recovered</strong> now. Against all odds.
            That experience cracked something open. I saw exactly how broken the system is &mdash;
            how fragmented, how impersonal, how impossible to navigate when you&apos;re at your most vulnerable.
          </p>

          <p>
            Then my own health collapsed. 45 lbs gained. Pre-diabetic. Sleep apnea.
            I tried to find help and discovered the wellness space was hopelessly fragmented too &mdash;
            dozens of specialists, no coordination, no single place that treated the whole person.
          </p>

          <p style={{ color: "#fff", fontWeight: 500 }}>
            Two broken experiences &rarr; one conviction &rarr; Veyda.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  5. AskJayceContent — macOS Siri / Apple Intelligence panel         */
/* ------------------------------------------------------------------ */

export function AskJayceContent() {
  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: "#262626" }}>
      {/* Top — Siri label */}
      <div className="flex items-center justify-center pt-6 pb-4">
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            background: "linear-gradient(90deg, #7B5FE7, #5B8DEF, #E85D9A, #F2994A)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Siri
        </span>
      </div>

      {/* Conversation */}
      <div className="flex-1 flex flex-col gap-3 px-5 overflow-y-auto">
        {/* User bubble */}
        <div className="flex justify-end">
          <div
            className="px-4 py-2.5"
            style={{
              backgroundColor: "#0A84FF",
              color: "#fff",
              fontSize: 13,
              lineHeight: 1.5,
              borderRadius: 16,
              maxWidth: "80%",
            }}
          >
            What are you working on right now?
          </div>
        </div>

        {/* Siri response */}
        <div className="flex justify-start">
          <div
            className="px-4 py-2.5"
            style={{
              backgroundColor: "#3a3a3a",
              color: "#e0e0e0",
              fontSize: 13,
              lineHeight: 1.6,
              borderRadius: 16,
              maxWidth: "85%",
            }}
          >
            Building <strong style={{ color: "#fff" }}>Veyda</strong> &mdash; a tech-enabled integrative health platform
            built on five pillars of personalized, medically-backed wellness. Launching the first flagship health club
            in Los Angeles. Also heading into year 10 at the City of West Hollywood, and running Modern Weird on the side.
            <span className="ml-0.5 inline-block" style={{ width: 2, height: 14, backgroundColor: "#e0e0e0", animation: "pulse 1.5s infinite", verticalAlign: "text-bottom" }} />
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="px-5 pb-4 pt-3">
        <div
          className="flex items-center gap-2 rounded-2xl px-4"
          style={{ height: 40, backgroundColor: "#1a1a1a", border: "0.5px solid rgba(255,255,255,0.1)" }}
        >
          <input
            type="text"
            placeholder="Ask Siri..."
            readOnly
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 13, color: "#e0e0e0" }}
          />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: "#8e8e93", flexShrink: 0 }}>
            <path d="M12 2v10M8 5.5A4 4 0 0116 5.5v4a4 4 0 01-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M5 11a7 7 0 0014 0M12 18v4M9 22h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Aurora gradient bar */}
        <div
          className="mt-2 rounded-full"
          style={{
            height: 2,
            background: "linear-gradient(90deg, #7B5FE7, #5B8DEF, #E85D9A, #F2994A, #7B5FE7)",
            backgroundSize: "200% 100%",
            animation: "aurora 3s linear infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes aurora {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  6. SkeletonProjectsContent — macOS Finder.app                      */
/* ------------------------------------------------------------------ */

const finderFavorites = [
  { name: "AirDrop", icon: "airdrop" },
  { name: "Recents", icon: "clock" },
  { name: "Applications", icon: "grid" },
  { name: "Desktop", icon: "desktop" },
  { name: "Documents", icon: "doc" },
  { name: "Downloads", icon: "download" },
  { name: "Projects", icon: "folder" },
] as const

const finderTags = [
  { name: "Red", color: "#FF3B30" },
  { name: "Orange", color: "#FF9500" },
  { name: "Yellow", color: "#FFCC00" },
  { name: "Green", color: "#34C759" },
  { name: "Blue", color: "#007AFF" },
  { name: "Purple", color: "#AF52DE" },
] as const

const projectFolders = [
  { name: "Veyda" },
  { name: "Modern Weird" },
  { name: "City of WeHo" },
  { name: "Consulting" },
  { name: "Personal" },
] as const

function FinderIcon({ type }: { type: string }) {
  const size = 14
  switch (type) {
    case "airdrop":
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M7 17a7 7 0 0110 0M4 14a11 11 0 0116 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
    case "clock":
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/><path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
    case "grid":
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/></svg>
    case "desktop":
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
    case "doc":
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M6 3h8l6 6v12a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.5"/><path d="M14 3v6h6" stroke="currentColor" strokeWidth="1.5"/></svg>
    case "download":
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M12 3v12M12 15l-4-4M12 15l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case "folder":
    default:
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M2 8a2 2 0 012-2h4l2 2h10a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8z" stroke="currentColor" strokeWidth="1.5"/></svg>
  }
}

function FolderIcon64() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <path
        d="M8 20a4 4 0 014-4h12l4 4h24a4 4 0 014 4v24a4 4 0 01-4 4H12a4 4 0 01-4-4V20z"
        fill="#4A9EF7"
        stroke="#3A8DE0"
        strokeWidth="1"
      />
      <path
        d="M8 24h48v24a4 4 0 01-4 4H12a4 4 0 01-4-4V24z"
        fill="#5AB0FF"
      />
    </svg>
  )
}

export function SkeletonProjectsContent() {
  return (
    <div className="flex flex-col h-full" style={{ fontFamily: "inherit" }}>
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <div
          className="flex flex-col shrink-0 overflow-y-auto"
          style={{
            width: 180,
            backgroundColor: "#252525",
            borderRight: "0.5px solid rgba(255,255,255,0.08)",
          }}
        >
          <div
            className="px-3 pt-3 pb-1"
            style={{ fontSize: 11, fontWeight: 600, color: "#8e8e93", letterSpacing: "0.04em", textTransform: "uppercase" }}
          >
            Favorites
          </div>
          {finderFavorites.map((f) => (
            <div
              key={f.name}
              className="flex items-center gap-2 px-3 py-0.5 mx-1.5 rounded"
              style={{
                fontSize: 13,
                color: f.name === "Projects" ? "#fff" : "#e0e0e0",
                backgroundColor: f.name === "Projects" ? "#0A84FF" : "transparent",
                cursor: "default",
              }}
            >
              <span style={{ color: f.name === "Projects" ? "#fff" : "#8e8e93" }}>
                <FinderIcon type={f.icon} />
              </span>
              {f.name}
            </div>
          ))}

          <div
            className="px-3 pt-4 pb-1"
            style={{ fontSize: 11, fontWeight: 600, color: "#8e8e93", letterSpacing: "0.04em", textTransform: "uppercase" }}
          >
            Tags
          </div>
          {finderTags.map((t) => (
            <div
              key={t.name}
              className="flex items-center gap-2 px-3 py-0.5 mx-1.5"
              style={{ fontSize: 13, color: "#e0e0e0", cursor: "default" }}
            >
              <span className="rounded-full shrink-0" style={{ width: 10, height: 10, backgroundColor: t.color }} />
              {t.name}
            </div>
          ))}
        </div>

        {/* Main area — Icon grid */}
        <div
          className="flex-1 overflow-y-auto p-6"
          style={{ backgroundColor: "#1e1e1e" }}
        >
          <div className="flex flex-wrap gap-8 justify-start">
            {projectFolders.map((p) => (
              <div
                key={p.name}
                className="flex flex-col items-center gap-1"
                style={{ width: 80, cursor: "default" }}
              >
                <FolderIcon64 />
                <span className="text-center" style={{ fontSize: 12, color: "#e0e0e0", wordBreak: "break-word" }}>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div
        className="flex items-center px-4 shrink-0"
        style={{ height: 22, backgroundColor: "#2a2a2a", borderTop: "0.5px solid rgba(255,255,255,0.08)" }}
      >
        <span style={{ fontSize: 11, color: "#8e8e93" }}>5 items</span>
        <span className="flex-1" />
        <span style={{ fontSize: 11, color: "#8e8e93" }}>Jayce &rsaquo; Projects</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  7. SkeletonDraftContent — kept for backward compatibility          */
/* ------------------------------------------------------------------ */

export function SkeletonDraftContent() {
  return (
    <div className="flex flex-col gap-5 p-7" style={{ backgroundColor: "#1e1e1e" }}>
      <div className="flex flex-col gap-2">
        <div className="rounded" style={{ height: 10, width: "100%", backgroundColor: "#2d2d2d" }} />
        <div className="rounded" style={{ height: 10, width: "92%", backgroundColor: "#2d2d2d" }} />
        <div className="rounded" style={{ height: 10, width: "80%", backgroundColor: "#2d2d2d" }} />
      </div>
      <div className="rounded-lg" style={{ height: 112, width: "100%", backgroundColor: "#2d2d2d", position: "relative" }}>
        <span className="absolute inset-0 flex items-center justify-center" style={{ fontSize: 10, color: "#8e8e93", fontFamily: "monospace" }}>
          Image
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <div className="rounded" style={{ height: 10, width: "100%", backgroundColor: "#2d2d2d" }} />
        <div className="rounded" style={{ height: 10, width: "75%", backgroundColor: "#2d2d2d" }} />
        <div className="rounded" style={{ height: 10, width: "83%", backgroundColor: "#2d2d2d" }} />
        <div className="rounded" style={{ height: 10, width: "66%", backgroundColor: "#2d2d2d" }} />
      </div>
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", fontFamily: "monospace" }}>
        still writing this part
        <span className="ml-0.5 inline-block" style={{ height: 12, width: 2, backgroundColor: "rgba(255,255,255,0.2)", animation: "pulse 1.5s infinite" }} />
      </span>
    </div>
  )
}
