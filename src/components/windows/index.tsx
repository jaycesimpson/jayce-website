import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"

/* ------------------------------------------------------------------ */
/*  1. AboutContent                                                    */
/* ------------------------------------------------------------------ */

export function AboutContent() {
  return (
    <div className="flex h-full flex-col justify-start gap-6 p-7">
      <div className="flex flex-col gap-6">
        {/* Subtitle */}
        <span className="text-xs font-medium uppercase tracking-[0.15em] text-amber-400/70">
          CEO &middot; Builder &middot; Strategist
        </span>

        {/* Name */}
        <h1 className="text-[42px] font-[800] leading-[1] tracking-tight bg-gradient-to-b from-white to-white/65 bg-clip-text text-transparent">
          Jayce Simpson
        </h1>

        {/* Bio */}
        <div className="flex flex-col gap-4 text-[14.5px] leading-[1.7] text-white/55">
          <p>
            I build{" "}
            <span className="font-semibold text-white/90">
              digital systems that make complex things feel simple
            </span>
            . Currently the CEO of{" "}
            <span className="font-semibold text-white/90">Veyda</span> — a
            tech-enabled integrative health platform launching in Los Angeles.
          </p>
          <p>
            For nearly a decade, I&apos;ve led digital media for the{" "}
            <span className="font-semibold text-white/90">
              City of West Hollywood
            </span>
            . I run{" "}
            <span className="font-semibold text-white/90">Modern Weird</span>, a
            digital agency for the ones who know. Before all that: co-founded
            startups, got funded by the Gores family at 19, dropped out of college
            in a month, and grew up in a family where tech was the dinner
            conversation.
          </p>
        </div>

        {/* Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          <Badge
            variant="outline"
            className="border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs px-3 py-1"
          >
            CEO, Veyda
          </Badge>
          <Badge variant="outline" className="text-xs px-3 py-1">Digital Media, WeHo</Badge>
          <Badge variant="outline" className="text-xs px-3 py-1">Modern Weird</Badge>
          <Badge variant="outline" className="text-xs px-3 py-1">Entrepreneur</Badge>
          <Badge variant="outline" className="text-xs px-3 py-1">Los Angeles</Badge>
        </div>
      </div>

      {/* Social links */}
      <div className="flex flex-wrap items-center gap-5 border-t border-white/[0.06] pt-5 font-mono text-[12px] text-white/35">
        <a
          href="https://linkedin.com/in/jaycesimpson"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-amber-400"
        >
          LinkedIn &rarr;
        </a>
        <a
          href="https://instagram.com/jaycesimpson1"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-amber-400"
        >
          @jaycesimpson1
        </a>
        <a
          href="https://x.com/jaycesimpson"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-amber-400"
        >
          X / Twitter
        </a>
        <a
          href="mailto:jayce@jaycesimpson.com"
          className="transition-colors hover:text-amber-400"
        >
          Email
        </a>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  2. VeydaContent                                                    */
/* ------------------------------------------------------------------ */

export function VeydaContent() {
  return (
    <div className="flex flex-col gap-5 p-7">
      {/* Section label */}
      <span className="text-xs font-medium uppercase tracking-[0.15em] text-amber-400/70">
        Current Venture
      </span>

      {/* Pre-launch badge */}
      <Badge
        variant="outline"
        className="w-fit border-teal-500/40 bg-teal-500/10 text-teal-400"
      >
        <span className="relative mr-1.5 flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
        </span>
        Pre-Launch
      </Badge>

      {/* Title */}
      <h2 className="text-[22px] font-[700] leading-snug text-foreground">
        The future of integrative health
      </h2>

      {/* Description */}
      <div className="flex flex-col gap-3 text-[13.5px] leading-relaxed text-muted-foreground">
        <p>
          A tech-enabled platform built on five pillars of personalized,
          medically-backed wellness. Born from personal crisis. Built on the
          conviction that health shouldn&apos;t require a PhD to navigate.
        </p>
        <p>First flagship health club — Los Angeles.</p>
      </div>

      {/* Pillar chips */}
      <div className="flex flex-wrap gap-2">
        {["01", "02", "03", "04", "05"].map((n) => (
          <span
            key={n}
            className="rounded-md border border-dashed border-white/10 px-2.5 py-1 font-mono text-[11px] text-white/30"
          >
            pillar {n}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  3. TimelineContent                                                 */
/* ------------------------------------------------------------------ */

const timelineEntries = [
  {
    year: "2024–",
    name: "Veyda — CEO",
    description: "Tech-enabled integrative health. VP → President → CEO.",
    current: true,
  },
  {
    year: "2017–",
    name: "City of West Hollywood",
    description: "Digital Media Officer. 4× AFSCME board. 200+ employees.",
    current: false,
  },
  {
    year: "2021–23",
    name: "Monarch / Noble 33 / Agency",
    description: "Brand, marketing, digital strategy, tech architecture.",
    current: false,
  },
  {
    year: "2015–17",
    name: "Voyce App — Gores Family",
    description: "Co-founded. Beverly Hills. Funded at 19.",
    current: false,
  },
  {
    year: "2014–20",
    name: "Vection Group — CPO",
    description: "iOS-era startup. Co-founded with dad.",
    current: false,
  },
  {
    year: "~1996",
    name: "init",
    description: "SLO County, CA. Curiosity initialized.",
    faded: true,
  },
] as const

export function TimelineContent() {
  return (
    <div className="flex flex-col">
      {timelineEntries.map((entry, i) => (
        <div
          key={entry.name}
          className="group grid grid-cols-[54px_1fr] items-baseline gap-3 px-5 py-2.5 transition-colors hover:bg-white/[0.03]"
          style={{
            borderBottom:
              i < timelineEntries.length - 1
                ? "1px solid rgba(255,255,255,0.06)"
                : undefined,
          }}
        >
          <span
            className={`font-mono text-[10.5px] tabular-nums ${
              "faded" in entry && entry.faded
                ? "text-white/20"
                : "text-amber-400"
            }`}
          >
            {entry.year}
          </span>
          <div className="flex flex-col gap-0.5">
            <span
              className={`text-sm font-medium ${
                "current" in entry && entry.current
                  ? "text-teal-400"
                  : "faded" in entry && entry.faded
                    ? "text-white/30"
                    : "text-foreground"
              }`}
            >
              {entry.name}
            </span>
            <span
              className={`text-xs ${
                "faded" in entry && entry.faded
                  ? "text-white/15"
                  : "text-muted-foreground"
              }`}
            >
              {entry.description}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  4. OriginContent                                                   */
/* ------------------------------------------------------------------ */

const originCards = [
  {
    text: (
      <>
        I found my mom minutes before she would have died.{" "}
        <span className="text-amber-400 font-medium">Cerebral aneurysm</span>.
        Severity 4 of 4. She wasn&apos;t expected to survive.
      </>
    ),
  },
  {
    text: (
      <>
        I handled{" "}
        <span className="text-amber-400 font-medium">everything</span> —
        insurance, care coordination, every decision — while my own life was
        falling apart. She&apos;s 95% recovered now.
      </>
    ),
  },
  {
    text: (
      <>
        That experience{" "}
        <span className="text-amber-400 font-medium">
          cracked something open
        </span>
        . I saw exactly how broken the system is.
      </>
    ),
  },
]

export function OriginContent() {
  return (
    <div className="flex flex-col gap-5 p-7">
      {/* Section label */}
      <span className="text-xs font-medium uppercase tracking-[0.15em] text-amber-400/70">
        The Why
      </span>

      {/* Blockquote cards */}
      <div className="flex flex-col gap-3">
        {originCards.map((card, i) => (
          <div
            key={i}
            className="rounded-lg border-l-2 border-amber-500/50 bg-white/[0.03] px-4 py-3 text-[13.5px] leading-relaxed text-muted-foreground"
          >
            {card.text}
          </div>
        ))}
      </div>

      {/* Prose paragraph */}
      <p className="border-t border-white/5 pt-3 text-xs leading-relaxed text-muted-foreground">
        After that, my own health collapsed. 45 lbs gained. Pre-diabetic.
        Sleep apnea. The wellness space was hopelessly fragmented. Two broken
        experiences → one conviction →{" "}
        <span className="font-semibold text-teal-400">Veyda</span>.
      </p>

      {/* Footer */}
      <span className="font-mono text-[11px] text-white/15">
        {"// origin_story.md"}
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  5. AskJayceContent                                                 */
/* ------------------------------------------------------------------ */

export function AskJayceContent() {
  return (
    <div className="flex flex-col gap-4 p-7">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white"
          >
            <path
              d="M12 2L14.09 8.26L20 9.27L15.55 13.97L16.91 20L12 16.9L7.09 20L8.45 13.97L4 9.27L9.91 8.26L12 2Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">
            Ask me anything
          </span>
          <span className="text-[11px] text-muted-foreground">
            Powered by the things I&apos;ve actually done
          </span>
        </div>
      </div>

      {/* Chat messages */}
      <div className="flex flex-col gap-3">
        {/* User message */}
        <div className="flex justify-end">
          <div className="max-w-[80%] rounded-2xl rounded-br-md bg-blue-500/15 px-3.5 py-2 text-[13px] text-foreground">
            What are you working on right now?
          </div>
        </div>

        {/* Bot response */}
        <div className="flex justify-start">
          <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/[0.05] px-3.5 py-2 text-[13px] leading-relaxed text-muted-foreground">
            Building <span className="font-semibold text-foreground">Veyda</span> —
            a tech-enabled integrative health platform. Five-pillar approach to
            personalized wellness, launching in LA. Also heading into year 10
            at the City of West Hollywood.
            <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-foreground" />
          </div>
        </div>
      </div>

      {/* Input row */}
      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 transition-colors focus-within:border-blue-500/50 focus-within:ring-2 focus-within:ring-blue-500/20">
        <input
          type="text"
          placeholder="Ask about my work, projects, background..."
          className="flex-1 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground/50 outline-none"
          readOnly
        />
        <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500 text-white transition-colors hover:bg-blue-600">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 19V5M12 5L5 12M12 5L19 12"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  6. SkeletonProjectsContent                                         */
/* ------------------------------------------------------------------ */

export function SkeletonProjectsContent() {
  return (
    <div className="flex flex-col gap-5 p-7">
      {/* Row: circle + lines */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>

      {/* Block: Coming soon */}
      <div className="relative overflow-hidden rounded-lg">
        <Skeleton className="h-24 w-full" />
        <span className="absolute inset-0 flex items-center justify-center font-mono text-xs text-muted-foreground/50">
          Coming soon
        </span>
      </div>

      {/* More lines */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  7. SkeletonDraftContent                                            */
/* ------------------------------------------------------------------ */

export function SkeletonDraftContent() {
  return (
    <div className="flex flex-col gap-5 p-7">
      {/* Header block */}
      <div className="relative overflow-hidden rounded-lg">
        <Skeleton className="h-10 w-full" />
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-muted-foreground/40">
          Header
        </span>
      </div>

      {/* Lines */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-11/12" />
        <Skeleton className="h-3 w-4/5" />
      </div>

      {/* Image block */}
      <div className="relative overflow-hidden rounded-lg">
        <Skeleton className="h-28 w-full" />
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-muted-foreground/40">
          Image
        </span>
      </div>

      {/* More lines */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-2/3" />
      </div>

      {/* Footer */}
      <span className="font-mono text-[11px] text-white/20">
        still writing this part
        <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-white/20" />
      </span>
    </div>
  )
}
