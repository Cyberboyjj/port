import { createFileRoute } from "@tanstack/react-router";
import {
  Code2, Server, Layout, Database, Cpu, Globe, Phone, Facebook, MessageCircle,
  ArrowUpRight, CheckCircle2, Sparkles, Rocket, Search, PenTool, Wrench,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Julius Okpanachi — Full-Stack Developer & Website Maker" },
      { name: "description", content: "Portfolio of Julius (Cyberoo) — full-stack developer building modern websites, web apps and back-end systems. Selected work, process and contact." },
      { property: "og:title", content: "Julius Okpanachi — Full-Stack Developer" },
      { property: "og:description", content: "Front-end & back-end developer. Selected work, process and how to hire me." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
});

const WHATSAPP = "https://wa.me/2349065296638?text=Hi%20Julius%2C%20I%27d%20like%20to%20work%20with%20you";
const TIKTOK = "https://www.tiktok.com/@cyberoo1";
const FACEBOOK = "https://web.facebook.com/julius.okpanachi.419";
const PHONE_DISPLAY = "+234 906 529 6638";

function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.6 6.32a5.5 5.5 0 0 1-3.32-1.11A5.52 5.52 0 0 1 14.17 2H11v13.4a2.6 2.6 0 1 1-1.85-2.49V9.66a5.84 5.84 0 1 0 5 5.78V9.34a8.66 8.66 0 0 0 5.45 1.9V8.08a5.5 5.5 0 0 1-.0-1.76z"/>
    </svg>
  );
}

import workCyberoo from "@/assets/work-cyberoo.jpg";
import workLanding from "@/assets/work-landing.jpg";
import workApi from "@/assets/work-api.jpg";
import workDashboard from "@/assets/work-dashboard.jpg";
import workBot from "@/assets/work-bot.jpg";
import workShop from "@/assets/work-shop.jpg";

type Work = {
  title: string;
  category: string;
  description: string;
  stack: string[];
  reference: string;
  cover: string;
  year: string;
};

const works: Work[] = [
  {
    title: "Cyberoo Studio",
    category: "Personal brand",
    description: "Short-form tech & dev content series shared with the Cyberoo audience on TikTok — building, breaking and explaining code in public.",
    stack: ["Content", "Tutorials", "Branding"],
    reference: TIKTOK,
    cover: "linear-gradient(135deg, oklch(0.55 0.22 320), oklch(0.65 0.2 250))",
    year: "Ongoing",
  },
  {
    title: "Small-business landing page",
    category: "Front-end",
    description: "Responsive marketing site with smooth scroll, WhatsApp lead capture and SEO-ready meta — built for fast load on mobile networks.",
    stack: ["React", "Tailwind", "Vercel"],
    reference: WHATSAPP,
    cover: "linear-gradient(135deg, oklch(0.78 0.18 160), oklch(0.7 0.18 190))",
    year: "2025",
  },
  {
    title: "REST API + auth backend",
    category: "Back-end",
    description: "Node/Express API with JWT auth, role-based access, PostgreSQL schema and rate limiting — deployed and monitored in production.",
    stack: ["Node.js", "Express", "PostgreSQL"],
    reference: WHATSAPP,
    cover: "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.7 0.2 50))",
    year: "2025",
  },
  {
    title: "Admin dashboard",
    category: "Full-stack",
    description: "Internal tool with charts, CRUD tables, CSV export and protected routes — connected to a Supabase backend with row-level security.",
    stack: ["Next.js", "Supabase", "TypeScript"],
    reference: WHATSAPP,
    cover: "linear-gradient(135deg, oklch(0.7 0.18 280), oklch(0.6 0.22 320))",
    year: "2025",
  },
  {
    title: "WhatsApp lead bot",
    category: "Automation",
    description: "Custom automation that captures website leads, formats them and forwards directly to a WhatsApp business inbox in real time.",
    stack: ["Node.js", "Webhooks", "WhatsApp API"],
    reference: WHATSAPP,
    cover: "linear-gradient(135deg, oklch(0.72 0.17 150), oklch(0.78 0.16 190))",
    year: "2024",
  },
  {
    title: "E-commerce storefront",
    category: "Full-stack",
    description: "Product catalog, cart and Stripe checkout flow with order emails and an admin order view — built mobile-first.",
    stack: ["React", "Stripe", "Node.js"],
    reference: WHATSAPP,
    cover: "linear-gradient(135deg, oklch(0.75 0.18 50), oklch(0.7 0.2 25))",
    year: "2024",
  },
];

const process = [
  { icon: Search, title: "Discover", desc: "We talk on WhatsApp. I understand your goal, users and budget." },
  { icon: PenTool, title: "Design", desc: "I sketch the screens and data model, then confirm with you before coding." },
  { icon: Wrench, title: "Build", desc: "I ship in small, working pieces so you can see progress every few days." },
  { icon: Rocket, title: "Launch", desc: "I deploy to Vercel/your host, hand over the code and stay available for fixes." },
];

const testimonials = [
  { quote: "Delivered exactly what we asked for, on time, and explained everything clearly.", author: "Client · Lagos" },
  { quote: "He fixed bugs other developers couldn't even find. Site finally feels fast.", author: "Client · Abuja" },
  { quote: "Honest pricing and very responsive on WhatsApp. Will hire again.", author: "Client · Online" },
];

function Index() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-mono text-sm">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_var(--ring)]" />
            <span className="text-muted-foreground">cyberoo</span>
            <span className="text-foreground">/julius</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#work" className="hover:text-foreground transition">Work</a>
            <a href="#services" className="hover:text-foreground transition">Services</a>
            <a href="#process" className="hover:text-foreground transition">Process</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
          </nav>
          <a href={WHATSAPP} target="_blank" rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm backdrop-blur transition hover:border-primary hover:text-primary">
            <MessageCircle className="size-4" /> Hire me
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto max-w-6xl px-6 pt-20 pb-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-1 text-xs font-mono text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary animate-pulse" />
          Available for new projects
        </div>
        <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
          I build websites
          <br />
          <span className="bg-[image:var(--gradient-accent)] bg-clip-text text-transparent">that actually ship.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">
          I'm Julius — a full-stack developer based in Nigeria. I design, code
          and deploy fast, modern web apps end-to-end: front-end interfaces and
          the back-end systems that power them.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={WHATSAPP} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition hover:-translate-y-0.5">
            <MessageCircle className="size-5" /> Start a project
          </a>
          <a href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 font-medium backdrop-blur transition hover:border-primary">
            See selected work <ArrowUpRight className="size-4" />
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border/60 sm:grid-cols-4">
          {[
            { k: "30+", v: "Projects shipped" },
            { k: "5+", v: "Years coding" },
            { k: "24h", v: "Avg. reply time" },
            { k: "100%", v: "Code ownership" },
          ].map((s) => (
            <div key={s.v} className="bg-card/60 p-5 backdrop-blur">
              <p className="font-display text-3xl font-semibold text-foreground">{s.k}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="font-mono">Find me on</span>
          <a href={TIKTOK} target="_blank" rel="noreferrer" aria-label="TikTok"
            className="grid size-10 place-items-center rounded-full border border-border bg-card/60 transition hover:border-primary hover:text-primary">
            <TikTokIcon className="size-4" />
          </a>
          <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"
            className="grid size-10 place-items-center rounded-full border border-border bg-card/60 transition hover:border-primary hover:text-primary">
            <Facebook className="size-4" />
          </a>
          <a href={`tel:+2349065296638`} aria-label="Phone"
            className="grid size-10 place-items-center rounded-full border border-border bg-card/60 transition hover:border-primary hover:text-primary">
            <Phone className="size-4" />
          </a>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">// selected work</h2>
            <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Recent projects & references</p>
          </div>
          <a href={WHATSAPP} target="_blank" rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition">
            Request case study <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((w) => (
            <a key={w.title} href={w.reference} target="_blank" rel="noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur transition hover:border-primary hover:-translate-y-1">
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 transition group-hover:scale-110" style={{ background: w.cover }} />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-background/70 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-foreground backdrop-blur">
                  {w.category}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-background/70 px-2.5 py-1 text-[10px] font-mono text-muted-foreground backdrop-blur">
                  {w.year}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold leading-tight">{w.title}</h3>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{w.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {w.stack.map((t) => (
                    <span key={t} className="rounded-full border border-border/70 px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Want a private demo, source code walkthrough or a client reference?{" "}
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="text-primary hover:underline">
            Ask on WhatsApp
          </a>{" "}— I'll send what's relevant to your project.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">// what I do</h2>
        <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Services</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Layout, title: "Front-end engineering", desc: "Pixel-tight, accessible UIs with React, TypeScript and Tailwind." },
            { icon: Server, title: "Back-end systems", desc: "APIs, auth, payments and integrations that don't break under load." },
            { icon: Database, title: "Databases & data", desc: "Schema design, queries and storage that scale with your product." },
            { icon: Globe, title: "Full websites", desc: "Landing pages, business sites and dashboards — designed and shipped." },
            { icon: Cpu, title: "Automation & scripts", desc: "Custom tools and bots that take repetitive work off your plate." },
            { icon: Code2, title: "Code reviews & fixes", desc: "Audit existing projects, squash bugs, and ship the next version." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title}
              className="group rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition hover:border-primary hover:-translate-y-1">
              <Icon className="size-6 text-primary transition group-hover:scale-110" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">// how I work</h2>
        <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A simple 4-step process</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <div key={p.title} className="relative rounded-2xl border border-border bg-card/60 p-6 backdrop-blur">
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
              <p.icon className="mt-4 size-6 text-primary" />
              <h3 className="mt-4 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">// stack</h2>
        <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Tools I build with</p>
        <div className="mt-8 flex flex-wrap gap-2 font-mono text-sm">
          {["React", "TypeScript", "Next.js", "Tailwind", "Node.js", "Express", "PostgreSQL", "MongoDB", "Supabase", "REST", "GraphQL", "Stripe", "Vercel", "Git"].map((t) => (
            <span key={t} className="rounded-full border border-border bg-card/40 px-3 py-1.5 text-muted-foreground transition hover:border-primary hover:text-primary">{t}</span>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">// references</h2>
        <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">What clients say</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.author} className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur">
              <Sparkles className="size-5 text-primary" />
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground">"{t.quote}"</blockquote>
              <figcaption className="mt-4 font-mono text-xs text-muted-foreground">— {t.author}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Need to verify a reference? I'll connect you directly with past clients on request.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card/60 p-10 backdrop-blur sm:p-14">
          <div className="absolute -top-24 -right-24 size-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Got a project in mind?</h2>
            <p className="mt-3 max-w-lg text-muted-foreground">
              The fastest way to reach me is WhatsApp. Send a quick brief — I'll
              reply with a plan and a price within 24 hours.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              {["Free 15-min consultation", "Fixed price, no surprises", "You own 100% of the code"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--whatsapp)] px-6 py-3 font-medium text-[color:var(--whatsapp-foreground)] transition hover:-translate-y-0.5">
                <MessageCircle className="size-5" /> Message on WhatsApp
              </a>
              <a href={FACEBOOK} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium transition hover:border-primary">
                <Facebook className="size-5" /> Facebook
              </a>
              <a href={TIKTOK} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium transition hover:border-primary">
                <TikTokIcon className="size-4" /> TikTok
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Julius Okpanachi · Built by Cyberoo</p>
          <div className="flex items-center gap-4 font-mono">
            <a href={`tel:+2349065296638`} className="hover:text-primary transition">{PHONE_DISPLAY}</a>
            <a href={FACEBOOK} target="_blank" rel="noreferrer" className="hover:text-primary transition">Facebook</a>
            <a href={TIKTOK} target="_blank" rel="noreferrer" className="hover:text-primary transition">TikTok</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[color:var(--whatsapp)] px-5 py-3 font-medium text-[color:var(--whatsapp-foreground)] shadow-[var(--shadow-glow)] transition hover:-translate-y-0.5">
        <MessageCircle className="size-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
