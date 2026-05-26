import { useState } from "react";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  MapPin,
  Calendar,
  Star,
  Quote,
  Send,
  Code2,
  Server,
  PenTool,
  Cloud,
  Wrench,
  Database,
  Layers,
  Zap,
  Gauge,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import { Section, SectionHeader } from "./Section";

const EMAIL = "hello@alex.dev";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative scroll-mt-20 overflow-hidden border-b border-border px-6 pb-24 pt-28 sm:px-10 lg:px-16"
    >
      {/* background pattern */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50 mask-fade-b" />
      <div className="pointer-events-none absolute -top-40 right-1/4 h-[500px] w-[500px] rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl animate-fade-in-up">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Available for new projects · May 2026
        </div>

        <h1 className="text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Building thoughtful{" "}
          <span className="text-muted-foreground">
            interfaces &amp; product systems
          </span>{" "}
          for the modern web.
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          I'm Alex Carter — a full-stack engineer focused on design systems,
          dashboards, and developer tools. I help product teams ship fast,
          accessible, and durable software.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex h-10 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-all hover:bg-foreground/90"
          >
            View Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition-all hover:border-foreground/30"
          >
            Contact Me
          </a>
          <CopyEmailButton />
        </div>

        <div className="mt-10 flex items-center gap-1">
          {[
            { href: "https://github.com", icon: Github, label: "GitHub" },
            { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
            { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
            { href: `mailto:${EMAIL}`, icon: Mail, label: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* stats row */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {[
            { k: "7+", v: "Years building" },
            { k: "40+", v: "Shipped projects" },
            { k: "12", v: "Open-source repos" },
            { k: "100%", v: "Lighthouse focus" },
          ].map((s) => (
            <div key={s.v} className="bg-card p-5">
              <div className="text-2xl font-semibold tracking-tight text-foreground">
                {s.k}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      onClick={copy}
      className="inline-flex h-10 items-center gap-2 rounded-md border border-dashed border-border bg-transparent px-3 font-mono text-xs text-muted-foreground transition-all hover:border-foreground/30 hover:text-foreground"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" /> Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" /> {EMAIL}
        </>
      )}
    </button>
  );
}

export function AboutSection() {
  const timeline = [
    { year: "2026", title: "Independent · Engineering consultant" },
    { year: "2023", title: "Senior Engineer · Linear-style SaaS" },
    { year: "2020", title: "Product Engineer · Y-Combinator startup" },
    { year: "2018", title: "Frontend Developer · Agency life" },
  ];
  return (
    <Section id="about">
      <SectionHeader
        eyebrow="01 · About"
        title="A quiet obsession with craft and clarity."
        description="I care about the small things — the way a button feels when you press it, the typography rhythm of a long document, how a database query degrades under load. I work best with small, ambitious teams who treat software as a craft, not a deliverable."
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Originally trained as an industrial designer, I moved into software
            seven years ago and never looked back. Today I split my time between
            building products and writing about the systems behind them.
          </p>
          <p>
            My philosophy is simple: <span className="text-foreground">ship the boring parts well</span>.
            Loading states, empty states, keyboard shortcuts, error messages —
            these are not afterthoughts. They are the product.
          </p>
          <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Lisbon, Portugal
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> GMT+0 · async-first
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mb-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            ~/journey
          </div>
          <ol className="relative space-y-5 border-l border-border pl-5">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[27px] top-1 flex h-3 w-3 items-center justify-center rounded-full border border-border bg-card">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
                <div className="font-mono text-xs text-muted-foreground">
                  {t.year}
                </div>
                <div className="text-sm text-foreground">{t.title}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

export function SkillsSection() {
  const groups = [
    {
      icon: Code2,
      title: "Frontend",
      items: ["React", "TypeScript", "Next.js", "TanStack", "Tailwind", "Motion"],
    },
    {
      icon: Server,
      title: "Backend",
      items: ["Node.js", "Bun", "tRPC", "GraphQL", "Hono", "PostgREST"],
    },
    {
      icon: Database,
      title: "Data",
      items: ["Postgres", "Supabase", "Redis", "Drizzle", "Prisma", "DuckDB"],
    },
    {
      icon: PenTool,
      title: "Design",
      items: ["Figma", "Design Systems", "Radix", "Shadcn", "Linear", "Vercel"],
    },
    {
      icon: Cloud,
      title: "DevOps",
      items: ["Cloudflare", "Vercel", "Docker", "Terraform", "GitHub Actions"],
    },
    {
      icon: Wrench,
      title: "Tools",
      items: ["VS Code", "Vim", "Raycast", "Arc", "Linear", "Notion"],
    },
  ];
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="02 · Tech stack"
        title="The tools I reach for."
        description="A pragmatic stack — boring where it matters, modern where it pays off."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div
            key={g.title}
            className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-foreground/20 hover:shadow-sm"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-muted">
                <g.icon className="h-4 w-4 text-foreground" />
              </span>
              <h3 className="text-sm font-semibold text-foreground">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((i) => (
                <span
                  key={i}
                  className="inline-flex items-center rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function ProjectsSection() {
  const projects = [
    {
      tag: "Featured · 2026",
      title: "Cobalt — Analytics Workspace",
      desc: "A self-serve product analytics platform with a SQL-first query editor, charts, and shareable dashboards. Built for teams who want Mixpanel power with Linear-level polish.",
      stack: ["Next.js", "Postgres", "ClickHouse", "tRPC"],
      gradient: "from-blue-500/15 via-indigo-500/10 to-transparent",
    },
    {
      tag: "Open source · 2025",
      title: "Glyph UI — Headless components",
      desc: "A tiny, accessible component library for design-system teams. 12kb gzipped, fully typed, with primitives composed from Radix and Floating UI.",
      stack: ["React", "TypeScript", "Radix", "Vite"],
      gradient: "from-emerald-500/15 via-teal-500/10 to-transparent",
    },
    {
      tag: "Client · 2025",
      title: "Northwind Admin",
      desc: "Internal admin and ops dashboard for a logistics startup. Command palette, role-based access, audit logs, and a custom data-grid handling 1M+ rows.",
      stack: ["React", "Hono", "Drizzle", "Cloudflare"],
      gradient: "from-orange-500/15 via-rose-500/10 to-transparent",
    },
    {
      tag: "Side project",
      title: "Margin — Reading app",
      desc: "A reading app for long-form articles and PDFs with annotation, sync, and a focused typography engine inspired by Instapaper and Reader.",
      stack: ["SwiftUI", "Bun", "Supabase"],
      gradient: "from-purple-500/15 via-fuchsia-500/10 to-transparent",
    },
  ];

  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="03 · Selected work"
        title="Projects shaped by real product decisions."
        description="A handful of recent builds — each one a small case study in trade-offs."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-foreground/20 hover:shadow-lg"
          >
            <div
              className={`relative aspect-[16/9] overflow-hidden border-b border-border bg-gradient-to-br ${p.gradient}`}
            >
              <div className="absolute inset-0 bg-grid opacity-40" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground backdrop-blur">
                <Sparkles className="h-3 w-3" /> {p.tag}
              </div>
              {/* mock UI */}
              <div className="absolute inset-x-8 bottom-0 top-12 rounded-t-lg border border-b-0 border-border bg-background/70 p-3 shadow-xl backdrop-blur transition-transform duration-500 group-hover:-translate-y-2">
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="h-1.5 w-3/4 rounded bg-muted" />
                  <div className="h-1.5 w-1/2 rounded bg-muted" />
                  <div className="h-1.5 w-2/3 rounded bg-muted" />
                </div>
              </div>
            </div>
            <div className="p-5">
              <h3 className="flex items-center gap-1.5 text-base font-semibold text-foreground">
                {p.title}
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <a
                  href="#"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-medium transition-colors hover:bg-accent"
                >
                  <ExternalLink className="h-3 w-3" /> Live demo
                </a>
                <a
                  href="#"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-medium transition-colors hover:bg-accent"
                >
                  <Github className="h-3 w-3" /> Source
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function ExperienceSection() {
  const jobs = [
    {
      role: "Engineering Consultant",
      company: "Independent",
      time: "2026 — Present",
      points: [
        "Advising early-stage teams on product architecture, design systems, and frontend performance",
        "Currently helping 3 funded startups ship their first version",
      ],
    },
    {
      role: "Senior Product Engineer",
      company: "Lumen (YC W22)",
      time: "2023 — 2026",
      points: [
        "Led the design system rebuild that reduced new-feature time by 40%",
        "Owned the dashboard rewrite to TanStack — TTI down from 3.4s to 0.9s",
        "Mentored 4 engineers across frontend and product",
      ],
    },
    {
      role: "Product Engineer",
      company: "Foldspace",
      time: "2020 — 2023",
      points: [
        "Built the billing, onboarding, and admin surfaces from scratch",
        "Designed and shipped the company's first public API",
      ],
    },
    {
      role: "Frontend Developer",
      company: "Studio Norm",
      time: "2018 — 2020",
      points: [
        "Delivered 20+ marketing sites for design-led clients in Europe",
      ],
    },
  ];
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="04 · Experience"
        title="A timeline of teams and roles."
      />
      <div className="space-y-3">
        {jobs.map((j) => (
          <div
            key={j.role + j.company}
            className="group grid gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/20 sm:grid-cols-[180px_1fr]"
          >
            <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {j.time}
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="text-base font-semibold text-foreground">
                  {j.role}
                </h3>
                <span className="text-sm text-muted-foreground">· {j.company}</span>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {j.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function ServicesSection() {
  const services = [
    { icon: Code2, title: "Web development", desc: "Production-grade React, TypeScript, and modern tooling." },
    { icon: Layers, title: "UI implementation", desc: "Pixel-honest builds from Figma — accessible by default." },
    { icon: LayoutDashboard, title: "Dashboards & admin", desc: "Internal tools that ops teams actually enjoy using." },
    { icon: Server, title: "Full-stack apps", desc: "End-to-end products: schema, API, frontend, deploys." },
    { icon: Gauge, title: "Performance audits", desc: "Lighthouse, bundle, and DB query work that pays off." },
    { icon: ShieldCheck, title: "Engineering review", desc: "Code, architecture, and process reviews for teams." },
  ];
  return (
    <Section id="services">
      <SectionHeader
        eyebrow="05 · Services"
        title="How I can help."
        description="Available for project work, retainers, and short engagements."
      />
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="group relative bg-card p-6 transition-colors hover:bg-accent/40"
          >
            <s.icon className="h-5 w-5 text-brand" />
            <h3 className="mt-4 text-sm font-semibold text-foreground">
              {s.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {s.desc}
            </p>
            <Zap className="absolute right-5 top-5 h-3.5 w-3.5 text-muted-foreground/0 transition-colors group-hover:text-brand" />
          </div>
        ))}
      </div>
    </Section>
  );
}

export function TestimonialsSection() {
  const items = [
    {
      quote:
        "Alex delivered what would have taken our team a quarter, in three weeks. The codebase he left behind is the cleanest we've onboarded against.",
      name: "Maya Okafor",
      role: "CTO · Lumen",
    },
    {
      quote:
        "Rare combination of design taste and engineering rigor. He cares about the things that make products feel premium.",
      name: "Daniel Park",
      role: "Head of Product · Foldspace",
    },
    {
      quote:
        "Pragmatic, fast, and a great communicator. Our internal tools have never been better.",
      name: "Lina Hauser",
      role: "Founder · Northwind",
    },
  ];
  return (
    <Section id="testimonials">
      <SectionHeader eyebrow="06 · Testimonials" title="Kind words from collaborators." />
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((t) => (
          <figure
            key={t.name}
            className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/20"
          >
            <Quote className="h-5 w-5 text-brand/70" />
            <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <div className="text-sm font-medium text-foreground">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export function BlogSection() {
  const posts = [
    {
      date: "Apr 2026",
      cat: "Engineering",
      title: "The case for boring databases in 2026",
      read: "8 min",
    },
    {
      date: "Mar 2026",
      cat: "Design systems",
      title: "Tokens, themes, and the lie of dark mode parity",
      read: "12 min",
    },
    {
      date: "Feb 2026",
      cat: "Performance",
      title: "Shipping a TanStack rewrite without breaking SEO",
      read: "6 min",
    },
    {
      date: "Jan 2026",
      cat: "Process",
      title: "Async-first engineering for 4-person teams",
      read: "5 min",
    },
  ];
  return (
    <Section id="blog">
      <SectionHeader
        eyebrow="07 · Writing"
        title="Notes on the craft."
        description="Occasional essays on engineering, design, and the in-between."
      />
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {posts.map((p, i) => (
          <a
            key={p.title}
            href="#"
            className={`group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-accent/40 ${
              i !== posts.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <span className="w-20 shrink-0 font-mono text-xs text-muted-foreground">
              {p.date}
            </span>
            <span className="hidden w-32 shrink-0 sm:block">
              <span className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {p.cat}
              </span>
            </span>
            <span className="flex-1 truncate text-sm font-medium text-foreground group-hover:text-brand">
              {p.title}
            </span>
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
              {p.read}
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </a>
        ))}
      </div>
    </Section>
  );
}

export function ContactSection() {
  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="08 · Contact"
        title="Let's build something carefully."
        description="I take on a small number of projects each quarter. If yours sounds like a fit, send a note."
      />
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-4 rounded-xl border border-border bg-card p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" placeholder="Ada Lovelace" />
            <Field label="Email" type="email" placeholder="ada@company.com" />
          </div>
          <Field label="Company" placeholder="Optional" />
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Project details
            </label>
            <textarea
              rows={5}
              placeholder="A short brief — what you're building, timeline, and what you'd want help with."
              className="w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground/30 focus:ring-2 focus:ring-ring/20"
            />
          </div>
          <button className="group inline-flex h-10 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-all hover:bg-foreground/90">
            Send message
            <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>

        <aside className="space-y-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Direct
            </div>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-2 flex items-center justify-between text-sm font-medium text-foreground hover:text-brand"
            >
              {EMAIL}
              <Mail className="h-4 w-4" />
            </a>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Elsewhere
            </div>
            <div className="mt-3 space-y-2">
              {[
                { icon: Github, label: "github.com/alexcarter", href: "#" },
                { icon: Linkedin, label: "linkedin.com/in/alexcarter", href: "#" },
                { icon: Twitter, label: "@alexcarter", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <s.icon className="h-3.5 w-3.5" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-dashed border-border bg-card/50 p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Star className="h-4 w-4 text-brand" />
              Booking Q3 2026
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Average response time: under 24h, weekdays.
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground/30 focus:ring-2 focus:ring-ring/20"
      />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <div className="font-mono">
          © 2026 Alex Carter · Crafted with React, TanStack &amp; Tailwind
        </div>
        <nav className="flex flex-wrap gap-5">
          {["about", "projects", "experience", "blog", "contact"].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="capitalize transition-colors hover:text-foreground"
            >
              {id}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
