import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import project4 from "@/assets/megntech.png";
import sudsonstone from "@/assets/sudsonstone.png";
import houstonsolar from "@/assets/houstonsolarandsecurityfilm.png";
import tawazoncpa from "@/assets/tawazoncpa.png";
import nestify from "@/assets/nestify.webp";
import nitec from "@/assets/nitec.webp";
import homedine from "@/assets/homedine.webp";
import chronotask from "@/assets/chronotask.webp";
import salesreelers from "@/assets/salesreelers.webp";
import syncsphere from "@/assets/sync.sphere.webp";
import docspot from "@/assets/docspot.webp";
import Insurance from "@/assets/Insurance.webp";
import tripglide from "@/assets/tripglide.webp";

/* ---------- Shared bits ---------- */

export function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
      <span className="font-mono text-primary">{index}</span>
      <span className="h-[1px] w-8 bg-white/20" />
      <span>{title}</span>
    </div>
  );
}

export function BigHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.98] font-bold tracking-[-0.03em] text-gradient">
      {children}
    </h2>
  );
}

/* ---------- 02 · Trust marquee ---------- */

const TECHS = [
  "React", "Next.js", "TypeScript", "Node.js", "Tailwind", "GSAP",
  "Framer Motion", "Postgres", "MongoDB", "Docker", "AWS", "Vercel",
  "Supabase", "Prisma", "Three.js", "Figma",
];

export function TrustBar() {
  return (
    <section className="relative py-16 border-y border-white/10 bg-ink/40">
      <div className="mx-auto max-w-7xl px-6 mb-8 flex items-end justify-between gap-4">
        <SectionLabel index="02" title="Trusted stack" />
        <span className="text-xs text-muted-foreground hidden sm:block">Built with tools loved by teams at Vercel, Linear & Stripe</span>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee">
          {[...TECHS, ...TECHS].map((t, i) => (
            <div key={i} className="flex items-center gap-4 shrink-0">
              <span className="h-2 w-2 rounded-full bg-primary/60" />
              <span className="font-display text-3xl md:text-5xl font-semibold text-white/70 hover:text-white transition">
                {t}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 · About ---------- */

const TIMELINE = [
  { year: "2020", title: "Started learning", body: "First lines of JS in an Islamabad café. Fell in love with the craft." },
  { year: "2021", title: "First client", body: "Shipped a small e‑commerce site. Realized code moves money." },
  { year: "2023", title: "Went global", body: "Signed clients across 6 countries. Built dedicated agency workflow." },
  { year: "2026", title: "Today", body: "Partnering with venture-backed teams on premium product surfaces." },
];

export function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit space-y-6">
          <SectionLabel index="03" title="Who I am" />
          <BigHeading>
            I don't ship <em className="italic font-light text-white/60">features</em>.
            <br />
            I ship <span className="text-gradient-red">outcomes.</span>
          </BigHeading>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
            Most portfolios list frameworks. I care about what happens after the site
            goes live — conversion, retention, revenue, credibility. Every pixel and
            every millisecond serves that goal.
          </p>
          <div className="flex gap-3 pt-2">
            <div className="glass rounded-2xl p-4">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Based in</div>
              <div className="font-display text-lg">Karachi → remote</div>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Timezone</div>
              <div className="font-display text-lg">Flexible / GMT+0</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          <div className="absolute left-[19px] md:left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <ol className="space-y-14">
            {TIMELINE.map((step, i) => (
              <motion.li
                key={step.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="relative pl-14 md:pl-20"
              >
                <span className="absolute left-0 md:left-1 top-1 h-10 w-10 rounded-full grid place-items-center glass-strong font-mono text-xs text-primary">
                  {step.year}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground mt-2 max-w-md">{step.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 · Numbers ---------- */

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString());
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, to, { duration: 2, ease: [0.16, 1, 0.3, 1] });
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => {
      c.stop();
      unsub();
    };
  }, [inView, mv, rounded, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

const NUMBERS = [
  { n: 128, suffix: "+", label: "Projects shipped" },
  { n: 34, suffix: "", label: "Countries served" },
  { n: 4, suffix: "+ yrs", label: "In the trenches" },
  { n: 98, suffix: "/100", label: "Avg. Lighthouse" },
  { n: 2743, suffix: "", label: "Coffees consumed" },
  { n: 99, suffix: "%", label: "Client satisfaction" },
];

export function Numbers() {
  return (
    <section className="relative py-28 border-y border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-xl">
            <SectionLabel index="04" title="Numbers that matter" />
            <BigHeading>Metrics, not vanity.</BigHeading>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Every partnership is measured — before, during, and after launch.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {NUMBERS.map((it) => (
            <div key={it.label} className="bg-background p-5 sm:p-8 md:p-10 group hover:bg-ink transition min-w-0">
              <div className="font-display text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-gradient break-words leading-[1.05]">
                <Counter to={it.n} suffix={it.suffix} />
              </div>
              <div className="mt-3 text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground group-hover:text-primary transition break-words">
                {it.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ---------- 05 · Services ---------- */

const SERVICES = [
  { title: "Full-stack development", icon: "◆", desc: "End-to-end product engineering with React, Node & typed APIs.", tech: ["React", "Node", "Postgres"] },
  { title: "Landing pages", icon: "▲", desc: "Conversion-obsessed marketing sites that ship in weeks, not months.", tech: ["Next.js", "Framer", "GSAP"] },
  { title: "SaaS dashboards", icon: "▣", desc: "Data-dense product UIs with a design language your team will love.", tech: ["React", "shadcn", "Recharts"] },
  { title: "E-commerce", icon: "◈", desc: "Headless commerce experiences with cinematic product storytelling.", tech: ["Shopify", "Next.js", "Sanity"] },
  { title: "Performance audits", icon: "❯", desc: "From 40 to 100 Lighthouse — often within a single sprint.", tech: ["Core Web Vitals"] },
  { title: "AI integration", icon: "✦", desc: "Ship real AI features: chat, search, agents, automation.", tech: ["OpenAI", "Vercel AI", "RAG"] },
];

export function Services() {
  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-xl">
            <SectionLabel index="05" title="Services" />
            <BigHeading>What we can build together.</BigHeading>
          </div>
          <a href="#contact" data-cursor="hover" className="text-sm text-primary hover:underline">Something else? Let's talk →</a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.7 }}
              data-cursor="hover"
              className="group relative rounded-3xl glass p-8 overflow-hidden hover:border-white/20 transition"
            >
              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition duration-700" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl grid place-items-center glass-strong text-primary text-2xl mb-6 group-hover:rotate-6 transition">
                  {s.icon}
                </div>
                <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
                <p className="text-muted-foreground mt-3 leading-relaxed">{s.desc}</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {s.tech.map((t) => (
                    <span key={t} className="text-[10px] uppercase tracking-widest text-muted-foreground border border-white/10 rounded-full px-2 py-1">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex items-center justify-between text-sm">
                  <span className="text-white/80 group-hover:text-primary transition">Learn more</span>
                  <span className="h-8 w-8 rounded-full grid place-items-center border border-white/10 group-hover:bg-primary group-hover:border-primary transition">→</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 · Tech arsenal ---------- */

const ARSENAL: Record<string, { name: string; xp: string }[]> = {
  Frontend: [
    { name: "React", xp: "5 yrs" }, { name: "Next.js", xp: "4 yrs" },
    { name: "TypeScript", xp: "4 yrs" }, { name: "Tailwind", xp: "4 yrs" },
    { name: "Framer Motion", xp: "3 yrs" }, { name: "GSAP", xp: "2 yrs" },
    { name: "Three.js", xp: "2 yrs" }, { name: "Radix / shadcn", xp: "3 yrs" },
  ],
  Backend: [
    { name: "Node.js", xp: "5 yrs" }, { name: "tRPC", xp: "3 yrs" },
    { name: "Prisma", xp: "3 yrs" }, { name: "Postgres", xp: "4 yrs" },
    { name: "Redis", xp: "2 yrs" }, { name: "GraphQL", xp: "3 yrs" },
  ],
  Cloud: [
    { name: "AWS", xp: "3 yrs" }, { name: "Vercel", xp: "4 yrs" },
    { name: "Cloudflare", xp: "3 yrs" }, { name: "Docker", xp: "3 yrs" },
    { name: "Supabase", xp: "2 yrs" },
  ],
  Design: [
    { name: "Figma", xp: "5 yrs" }, { name: "Rive", xp: "1 yr" },
    { name: "Blender", xp: "1 yr" }, { name: "Spline", xp: "1 yr" },
  ],
};

export function Arsenal() {
  const [active, setActive] = useState<keyof typeof ARSENAL>("Frontend");
  return (
    <section className="relative py-32 border-y border-white/10 bg-ink/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-xl">
            <SectionLabel index="06" title="Tech arsenal" />
            <BigHeading>The tools I fight with.</BigHeading>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(ARSENAL).map((k) => (
              <button
                key={k}
                onClick={() => setActive(k as keyof typeof ARSENAL)}
                data-cursor="hover"
                className={`px-4 py-2 rounded-full text-sm border transition ${
                  active === k
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-white/10 text-muted-foreground hover:text-white hover:border-white/30"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
        >
          {ARSENAL[active].map((t) => (
            <div
              key={t.name}
              data-cursor="hover"
              className="group relative rounded-2xl glass p-6 hover:border-primary/50 transition overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition"
                style={{ background: "radial-gradient(200px circle at 50% 0%, rgba(255,45,45,.15), transparent 70%)" }} />
              <div className="relative">
                <div className="font-display text-xl font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{t.xp} in production</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- 07 · Process ---------- */

const STEPS = [
  { k: "01", t: "Discovery", d: "We map goals, users, competitors and constraints." },
  { k: "02", t: "Research", d: "Data-driven insights before a single pixel is drawn." },
  { k: "03", t: "Wireframe", d: "Rapid low-fi prototypes to validate direction." },
  { k: "04", t: "UI Design", d: "A bespoke visual system tailored to your brand." },
  { k: "05", t: "Development", d: "Type-safe, performant, tested code — no shortcuts." },
  { k: "06", t: "QA & Optimize", d: "Cross-device, Core Web Vitals, accessibility." },
  { k: "07", t: "Launch", d: "Ship on day one, iterate on day two." },
];

export function Process() {
  return (
    <section id="process" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="space-y-3 mb-14 max-w-2xl">
          <SectionLabel index="07" title="How we work" />
          <BigHeading>A calm, opinionated process.</BigHeading>
        </div>

        <div className="relative overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-4 min-w-max">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.k}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="w-[280px] shrink-0 rounded-3xl glass p-6 relative"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-primary text-sm">{s.k}</span>
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div className="font-display text-2xl font-semibold">{s.t}</div>
                <p className="text-muted-foreground mt-3 text-sm">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 08 · Case studies ---------- */

const CASES = [
  {
    tag: "Local Business · Auto Care",
    name: "Suds On Stone",
    year: "2026",
    metric: "Top-rated in Greenville, SC",
    body: "A high-impact marketing site for a premium mobile detailing crew serving the Upstate. Delivered a bold brand-forward hero, streamlined booking flow, and service pages engineered to convert local search traffic into driveway appointments.",
    image: sudsonstone,
    link: "https://sudsonstone.com/",
    tech: ["React", "Tailwind", "SEO", "Booking"],
  },
  {
    tag: "Home Services · Solar & Security Film",
    name: "Houston Solar & Security Film",
    year: "2026",
    metric: "+220% local leads",
    body: "A polished, trust-building web presence for a Houston window-film specialist. Clean service architecture, clear CTAs, and mobile-first booking flow turned casual browsers into scheduled consultations.",
    image: houstonsolar,
    link: "https://houstonsolarandsecurityfilm.com/",
    tech: ["React", "Tailwind", "SEO", "Lead Forms"],
  },
  {
    tag: "Finance · Accounting",
    name: "Tawazon CPA",
    year: "2026",
    metric: "+180% consultation bookings",
    body: "A refined digital presence for a forward-thinking CPA firm. Trust-building service architecture, clear pricing pathways, and a friction-free consultation booking flow turn complex accounting into approachable client conversations.",
    image: tawazoncpa,
    link: "https://tawazoncpa.com/",
    tech: ["React", "Tailwind", "SEO", "Lead Forms"],
  },
  {
    tag: "Web Development • Agency",
    name: "MegnTech",
    year: "2026",
    metric: "150+ Leads ↑",
    body: "A premium web development agency website focused on generating qualified leads through modern UI, fast performance, SEO optimization, and conversion-focused design.",
    image: project4,
    tech: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://megntech.com",
  },
];

export function CaseStudies() {
  return (
    <section id="work" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 mb-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <SectionLabel index="08" title="Selected work" />
            <BigHeading>Featured case studies.</BigHeading>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Four out of one hundred. The full archive lives inside a private
            Notion — send a note and I'll share what's relevant.
          </p>
        </div>
      </div>

      <div className="space-y-24">
        {CASES.map((c, i) => (
          <motion.article
            key={c.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9 }}
            className="mx-auto max-w-7xl px-6"
          >
            <div className={`grid lg:grid-cols-12 gap-10 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="lg:col-span-7 group relative rounded-3xl overflow-hidden border border-white/10" data-cursor="view" data-cursor-label="Open">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-[1500ms] group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                <div className="absolute left-6 top-6 flex items-center gap-2 text-xs">
                  <span className="glass-strong rounded-full px-3 py-1 uppercase tracking-widest">{c.tag}</span>
                  <span className="glass-strong rounded-full px-3 py-1 font-mono">{c.year}</span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="text-primary font-mono text-sm">0{i + 1} / 0{CASES.length}</div>
                <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-gradient">{c.name}</h3>
                <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm">
                  <span className="text-primary">↗</span> {c.metric}
                </div>
                <p className="text-muted-foreground leading-relaxed">{c.body}</p>
                <div className="flex flex-wrap gap-2">
                  {c.tech.map((t) => (
                    <span key={t} className="text-[11px] text-white/80 border border-white/15 rounded-full px-3 py-1">{t}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href={(c as { link?: string }).link ?? "#"} target={(c as { link?: string }).link ? "_blank" : undefined} rel={(c as { link?: string }).link ? "noopener noreferrer" : undefined} data-cursor="hover" className="btn-magnetic rounded-full bg-white px-5 py-2.5 text-sm text-black">Read case study</a>
                  <a href={(c as { link?: string }).link ?? "#"} target={(c as { link?: string }).link ? "_blank" : undefined} rel={(c as { link?: string }).link ? "noopener noreferrer" : undefined} data-cursor="hover" className="btn-magnetic rounded-full border border-white/15 px-5 py-2.5 text-sm hover:bg-white/5">Live site ↗</a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 09 · Gallery ---------- */

const GALLERY = [
  { cat: "E-com", img: nitec, title: "Nitec" },
  { cat: "Mobile", img: docspot, title: "DocSpot" },
  { cat: "Landing", img: chronotask, title: "Chrono Task" },
  { cat: "E-com", img: nestify, title: "Nestify" },
  { cat: "Mobile", img: Insurance, title: "Insurance" },
  { cat: "Landing", img: salesreelers, title: "Sales Reelers" },
  { cat: "E-com", img: homedine, title: "HomeDine" },
  { cat: "Mobile", img: tripglide, title: "TripGlide" },
  { cat: "Landing", img: syncsphere, title: "Sync Sphere" },
];

export function Gallery() {
  const [filter, setFilter] = useState<string>("All");
  const cats = ["All", ...Array.from(new Set(GALLERY.map((g) => g.cat)))];
  const items = filter === "All" ? GALLERY : GALLERY.filter((g) => g.cat === filter);
  return (
    <section className="relative py-32 border-y border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <SectionLabel index="09" title="Project gallery" />
            <BigHeading>More things I've built.</BigHeading>
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                data-cursor="hover"
                className={`px-4 py-2 rounded-full text-sm border transition ${
                  filter === c ? "bg-white text-black border-white" : "border-white/15 text-muted-foreground hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {items.map((g, i) => (
            <motion.a
              key={g.title + i}
              href="#"
              data-cursor="view"
              data-cursor-label="View"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className={`group relative block mb-4 break-inside-avoid rounded-2xl overflow-hidden border border-white/10 ${
                i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"
              }`}
            >
              <img src={g.img} alt={g.title} loading="lazy" className="h-full w-full object-cover transition duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition" />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-primary">{g.cat}</div>
                  <div className="font-display text-xl">{g.title}</div>
                </div>
                <span className="h-9 w-9 rounded-full grid place-items-center glass-strong">↗</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 10 · Testimonials ---------- */

const TESTIMONIALS = [
  { name: "Elena Marchetti", role: "CTO · Lumen Labs", country: "🇮🇹", text: "Ayaan shipped in 6 weeks what took our team 6 months. Genuinely rare talent.", rating: 5, format: "text" },
  { name: "Marcus Weiss", role: "Founder · Northwind", country: "🇩🇪", text: "Our conversions tripled after launch. He treats your business like his own.", rating: 5, format: "text" },
  { name: "Priya Anand", role: "Head of Product · Kavan Pay", country: "🇮🇳", text: "The motion system he built for us became a hiring asset. Investors ask us who did it.", rating: 5, format: "text" },
  { name: "James O'Connor", role: "CEO · Glasspilot", country: "🇮🇪", text: "Best money we've spent. Period.", rating: 5, format: "text" },
];

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 mb-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <SectionLabel index="10" title="Kind words" />
            <BigHeading>Not my words — theirs.</BigHeading>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-8 w-8 rounded-full border-2 border-background"
                     style={{ background: `linear-gradient(135deg, hsl(${n * 60}, 70%, 40%), #000)` }} />
              ))}
            </div>
            <span>25+ founders shipped</span>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div className="marquee">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <article key={i} className="w-[380px] shrink-0 rounded-3xl glass p-6 whitespace-normal">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary to-primary/30 grid place-items-center font-display font-bold">
                  {t.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{t.name} <span className="ml-1">{t.country}</span></div>
                  <div className="text-xs text-muted-foreground truncate">{t.role}</div>
                </div>
                <div className="text-primary text-xs">{"★".repeat(t.rating)}</div>
              </div>
              <p className="text-white/85 leading-relaxed">"{t.text}"</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 11 · Success metrics ---------- */

const SUCCESS = [
  { k: "+320%", l: "Conversions", w: "88%" },
  { k: "+180%", l: "Organic traffic", w: "72%" },
  { k: "+250%", l: "Qualified leads", w: "84%" },
  { k: "98/100", l: "PageSpeed avg", w: "96%" },
  { k: "-45%", l: "Bounce rate", w: "60%" },
];

export function Success() {
  return (
    <section className="relative py-32 border-y border-white/10 bg-ink/30">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-5 space-y-6">
          <SectionLabel index="11" title="Client success" />
          <BigHeading>Real numbers, real launches.</BigHeading>
          <p className="text-muted-foreground max-w-md">
            Aggregated across the last 12 months of client work. Individual
            results are shared inside each case study.
          </p>
        </div>
        <div className="lg:col-span-7 space-y-4">
          {SUCCESS.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-baseline justify-between mb-3">
                <div className="font-display text-3xl md:text-4xl font-semibold text-gradient-red">{s.k}</div>
                <div className="text-sm text-muted-foreground">{s.l}</div>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: s.w }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-gradient-to-r from-primary to-white"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 12 · Experience ---------- */

const JOBS = [
  { co: "Independent", role: "Founder & Lead Engineer", when: "2023 — Now", body: "Partnering with venture-backed teams on premium product surfaces. React / Next / Framer.", tech: ["Next.js", "React", "GSAP"] },
  { co: "Formative Studio", role: "Senior Frontend Engineer", when: "2022 — 2023", body: "Shipped 12 client projects across fintech, health, and e-commerce.", tech: ["React", "Node", "AWS"] },
  { co: "Kavan Digital", role: "Full-stack Developer", when: "2021 — 2022", body: "Built internal tools and marketing sites for a boutique agency.", tech: ["Vue", "Laravel", "MySQL"] },
];

export function Experience() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="space-y-3 mb-14 max-w-2xl">
          <SectionLabel index="12" title="Experience" />
          <BigHeading>The road so far.</BigHeading>
        </div>
        <div className="space-y-2">
          {JOBS.map((j, i) => (
            <motion.details
              key={j.co}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group glass rounded-2xl p-6 open:bg-ink/60 open:border-primary/30 transition"
              open={i === 0}
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <div>
                  <div className="text-xs uppercase tracking-widest text-primary mb-1">{j.when}</div>
                  <div className="font-display text-2xl md:text-3xl font-semibold">{j.role} <span className="text-white/50">· {j.co}</span></div>
                </div>
                <span className="h-10 w-10 rounded-full grid place-items-center border border-white/15 group-open:rotate-45 transition">+</span>
              </summary>
              <div className="mt-4 grid md:grid-cols-[1fr_auto] gap-6 pt-4 border-t border-white/10">
                <p className="text-muted-foreground">{j.body}</p>
                <div className="flex flex-wrap gap-2">
                  {j.tech.map((t) => <span key={t} className="text-[11px] text-white/80 border border-white/15 rounded-full px-3 py-1">{t}</span>)}
                </div>
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 13 · FAQ ---------- */

const FAQS = [
  { q: "How long does it take to build a website?", a: "Most business websites are completed within 1–3 weeks depending on the number of pages, features, and revisions." },
  { q: "Do you create custom websites or use templates?", a: "Every website is designed and developed from scratch to match your brand, goals, and business requirements. We don't rely on generic templates." },
  { q: "Will my website be mobile-friendly?", a: "Yes. Every website is fully responsive and optimized for desktop, tablet, and mobile devices." },
  { q: "Can you redesign my existing website?", a: "Absolutely. We can transform outdated websites into modern, high-converting designs while preserving your existing content if needed." },
  { q: "Do you provide support after launch?", a: "Yes. We offer post-launch support, maintenance, updates, bug fixes, and performance optimization whenever you need them." },
];

export function FAQ() {
  return (
    <section className="relative py-32 border-y border-white/10">
      <div className="mx-auto max-w-4xl px-6">
        <div className="space-y-3 mb-14 text-center">
          <SectionLabel index="13" title="FAQ" />
          <BigHeading>Questions, answered.</BigHeading>
        </div>
        <div className="space-y-2">
          {FAQS.map((f, i) => (
            <details key={i} className="group glass rounded-2xl p-6 open:border-primary/30 transition">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="font-display text-lg md:text-xl">{f.q}</span>
                <span className="h-8 w-8 shrink-0 rounded-full grid place-items-center border border-white/15 group-open:bg-primary group-open:border-primary group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ---------- 15 · Footer ---------- */

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink/40 pt-20 pb-8 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 space-y-16">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-primary grid place-items-center font-display font-bold">A</div>
              <span className="font-display text-2xl">Ayaan Khan</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Independent engineer & designer. Building premium digital
              products for founders who care about the details.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available · Q3 2026
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Sitemap</div>
            <ul className="space-y-2 text-sm">
              {["Work", "About", "Services", "Process", "Contact"].map((x) => (
                <li key={x}><a href={`#${x.toLowerCase()}`} className="hover:text-primary transition">{x}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
  Connect
</div>

<ul className="space-y-2 text-sm">
  <li>
    <a
      href="https://x.com/Muhammad_Ayan09"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-primary transition"
    >
      Twitter / X ↗
    </a>
  </li>

  <li>
    <a
      href="https://www.linkedin.com/in/muhammad-ayan-19873a336/"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-primary transition"
    >
      LinkedIn ↗
    </a>
  </li>

  <li>
    <a
      href="https://github.com/Ayanzakhan"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-primary transition"
    >
      GitHub ↗
    </a>
  </li>

  <li>
    <a
      href="https://www.instagram.com/ayaan_design/"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-primary transition"
    >
      Instagram ↗
    </a>
  </li>

  <li>
    <a
      href="https://www.facebook.com/profile.php?id=100054666695667"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-primary transition"
    >
      Facebook ↗
    </a>
  </li>
</ul>
</div>
</div>

        <div className="font-display text-[clamp(3rem,15vw,14rem)] font-bold leading-none tracking-[-0.05em] text-gradient text-center select-none">
          AYAAN<span className="text-gradient-red">.</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Ayaan Khan. Handcrafted in Lisbon.</span>
          <span>Built with React · Framer Motion · Lenis</span>
        </div>
      </div>
    </footer>
  );
}
