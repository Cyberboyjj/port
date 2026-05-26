import { createFileRoute } from "@tanstack/react-router";
import { Code2, Server, Layout, Database, Cpu, Globe, Phone, Facebook, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Julius Okpanachi — Full-Stack Developer & Website Maker" },
      { name: "description", content: "Portfolio of Julius (Cyberoo) — full-stack developer building modern websites and web apps. Available for projects on WhatsApp." },
      { property: "og:title", content: "Julius Okpanachi — Full-Stack Developer" },
      { property: "og:description", content: "Front-end & back-end developer. Let's build your next website." },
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
const FACEBOOK = "https://facebook.com/julius.okpanachi.419";
const PHONE_DISPLAY = "+234 906 529 6638";

function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.6 6.32a5.5 5.5 0 0 1-3.32-1.11A5.52 5.52 0 0 1 14.17 2H11v13.4a2.6 2.6 0 1 1-1.85-2.49V9.66a5.84 5.84 0 1 0 5 5.78V9.34a8.66 8.66 0 0 0 5.45 1.9V8.08a5.5 5.5 0 0 1-.0-1.76z"/>
    </svg>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 font-mono text-sm">
          <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_var(--ring)]" />
          <span className="text-muted-foreground">cyberoo</span>
          <span className="text-foreground">/julius</span>
        </div>
        <a href={WHATSAPP} target="_blank" rel="noreferrer"
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm backdrop-blur transition hover:border-primary hover:text-primary">
          <MessageCircle className="size-4" /> Hire me
        </a>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Full-stack developer · Nigeria</p>
        <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
          I build websites
          <br />
          <span className="bg-[image:var(--gradient-accent)] bg-clip-text text-transparent">that actually ship.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">
          I'm Julius — a programmer and website maker. I design, code and deploy
          fast, modern web apps end-to-end: front-end interfaces and the back-end
          systems that power them.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={WHATSAPP} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition hover:-translate-y-0.5">
            <MessageCircle className="size-5" /> Chat on WhatsApp
          </a>
          <a href={`tel:+2349065296638`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 font-medium backdrop-blur transition hover:border-primary">
            <Phone className="size-5" /> {PHONE_DISPLAY}
          </a>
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
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">// what I do</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* Stack */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">// stack</h2>
        <div className="mt-6 flex flex-wrap gap-2 font-mono text-sm">
          {["React", "TypeScript", "Next.js", "Tailwind", "Node.js", "Express", "PostgreSQL", "MongoDB", "Supabase", "REST", "GraphQL", "Stripe", "Vercel"].map((t) => (
            <span key={t} className="rounded-full border border-border bg-card/40 px-3 py-1 text-muted-foreground">{t}</span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-6xl px-6 pb-32">
        <div className="overflow-hidden rounded-3xl border border-border bg-card/60 p-10 backdrop-blur sm:p-14">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Got a project in mind?</h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            The fastest way to reach me is WhatsApp. Send a quick brief — I'll
            reply with a plan and a price.
          </p>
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
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Julius Okpanachi · Built by Cyberoo</p>
          <p className="font-mono">{PHONE_DISPLAY}</p>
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
