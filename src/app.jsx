import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const NEON_GREEN = "#00ff9d";
const NEON_CYAN = "#00e5ff";
const NEON_PINK = "#ff2d78";
const BG = "#050508";

// ─── FLOATING PARTICLES ───────────────────────────────────────────────────────
function Particles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 2,
    color: [NEON_GREEN, NEON_CYAN, NEON_PINK][Math.floor(Math.random() * 3)],
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ─── GRID BACKGROUND ──────────────────────────────────────────────────────────
function GridBg() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,255,157,0.035) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,157,0.035) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
      }}
    />
  );
}

// ─── GLOW TEXT ────────────────────────────────────────────────────────────────
function GlowText({ children, color = NEON_GREEN, className = "" }) {
  return (
    <span
      className={className}
      style={{
        color,
        textShadow: `0 0 10px ${color}, 0 0 30px ${color}80, 0 0 60px ${color}40`,
      }}
    >
      {children}
    </span>
  );
}

// ─── SECTION REVEAL ───────────────────────────────────────────────────────────
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── TERMINAL COMPONENT ───────────────────────────────────────────────────────
const LINES = [
  { prompt: "~/portfolio", cmd: "whoami", out: "Arya Valerian · Full Stack Developer" },
  { prompt: "~/portfolio", cmd: "ls skills/", out: "React  Node.js  TypeScript  PostgreSQL  Docker  AWS" },
  { prompt: "~/portfolio", cmd: "cat status.json", out: '{ "available": true, "location": "Jakarta, ID" }' },
  { prompt: "~/portfolio", cmd: "git log --oneline -3", out: "a3f9d2c feat: ship new portfolio\n7b1e8a0 fix: squash all bugs\n2c4d5e1 init: hello world 🚀" },
];

function Terminal() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [typedCmd, setTypedCmd] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | showing

  useEffect(() => {
    if (visibleLines >= LINES.length) return;
    const line = LINES[visibleLines];
    let i = 0;
    setTypedCmd("");
    setPhase("typing");
    const t = setInterval(() => {
      i++;
      setTypedCmd(line.cmd.slice(0, i));
      if (i >= line.cmd.length) {
        clearInterval(t);
        setPhase("showing");
        setTimeout(() => setVisibleLines((v) => v + 1), 900);
      }
    }, 48);
    return () => clearInterval(t);
  }, [visibleLines]);

  return (
    <div
      className="relative rounded-xl overflow-hidden font-mono text-sm"
      style={{
        background: "rgba(0,0,0,0.85)",
        border: `1px solid ${NEON_GREEN}40`,
        boxShadow: `0 0 40px ${NEON_GREEN}20, inset 0 0 40px rgba(0,0,0,0.5)`,
      }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
        <span className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
        <span className="w-3 h-3 rounded-full bg-yellow-400 opacity-70" />
        <span className="w-3 h-3 rounded-full" style={{ background: NEON_GREEN, opacity: 0.7 }} />
        <span className="ml-3 text-xs" style={{ color: NEON_GREEN + "80" }}>bash — portfolio</span>
      </div>
      <div className="p-5 space-y-3 min-h-[220px]">
        {LINES.slice(0, visibleLines).map((l, i) => (
          <div key={i} className="space-y-0.5">
            <div className="flex gap-2">
              <span style={{ color: NEON_CYAN }}>❯</span>
              <span style={{ color: "#888" }}>{l.prompt}</span>
              <span style={{ color: NEON_GREEN }}>{l.cmd}</span>
            </div>
            <div className="pl-4 whitespace-pre" style={{ color: "#ccc" }}>{l.out}</div>
          </div>
        ))}
        {visibleLines < LINES.length && (
          <div className="flex gap-2">
            <span style={{ color: NEON_CYAN }}>❯</span>
            <span style={{ color: "#888" }}>{LINES[visibleLines].prompt}</span>
            <span style={{ color: NEON_GREEN }}>{typedCmd}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              style={{ color: NEON_GREEN }}
            >█</motion.span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{
        background: scrolled ? "rgba(5,5,8,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid ${NEON_GREEN}20` : "none",
        transition: "all 0.4s ease",
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <GlowText className="text-xl font-black tracking-wider font-mono">
          &lt;ARYA/&gt;
        </GlowText>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="text-sm font-mono tracking-widest uppercase transition-all duration-300"
              style={{ color: "#666" }}
              onMouseEnter={(e) => {
                e.target.style.color = NEON_GREEN;
                e.target.style.textShadow = `0 0 8px ${NEON_GREEN}`;
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#666";
                e.target.style.textShadow = "none";
              }}
            >
              {l}
            </button>
          ))}
        </div>
        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block h-0.5 w-6"
              style={{ background: NEON_GREEN, boxShadow: `0 0 6px ${NEON_GREEN}` }}
              animate={menuOpen ? (i === 1 ? { opacity: 0 } : i === 0 ? { rotate: 45, y: 8 } : { rotate: -45, y: -8 }) : { opacity: 1, rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
          ))}
        </button>
      </div>
      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 flex flex-col gap-4 pb-4"
            style={{ borderTop: `1px solid ${NEON_GREEN}20` }}
          >
            {NAV_LINKS.map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(l)}
                className="text-left font-mono tracking-widest uppercase text-sm pt-4 pl-2"
                style={{ color: NEON_GREEN }}
              >
                {l}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 overflow-hidden">
      <Particles />
      {/* Ambient glow blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${NEON_GREEN}15 0%, transparent 70%)` }} />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${NEON_CYAN}12 0%, transparent 70%)` }} />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="font-mono text-sm tracking-[0.3em] mb-4" style={{ color: NEON_GREEN }}>
                // AVAILABLE FOR HIRE
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none mb-4 tracking-tight">
                <span className="block text-white">ARYA</span>
                <GlowText className="block" color={NEON_GREEN}>VALERIAN</GlowText>
              </h1>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px flex-1 max-w-[60px]" style={{ background: NEON_CYAN }} />
                <span className="font-mono text-sm tracking-widest uppercase" style={{ color: NEON_CYAN }}>
                  Full Stack Developer · Web Engineer
                </span>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-md">
                I architect blazing-fast digital experiences with modern tech stacks.
                From pixel-perfect UIs to scalable backend systems — I ship what matters.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-7 py-3 font-mono font-bold tracking-wider text-sm uppercase"
                  style={{
                    background: NEON_GREEN,
                    color: "#000",
                    boxShadow: `0 0 24px ${NEON_GREEN}60`,
                    borderRadius: 4,
                  }}
                >
                  View Projects
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-7 py-3 font-mono font-bold tracking-wider text-sm uppercase border"
                  style={{
                    background: "transparent",
                    color: NEON_CYAN,
                    borderColor: NEON_CYAN + "60",
                    boxShadow: `0 0 16px ${NEON_CYAN}20`,
                    borderRadius: 4,
                  }}
                >
                  Contact Me
                </motion.button>
              </div>
              {/* Social icons */}
              <div className="flex gap-5">
                {[
                  { icon: "GH", label: "GitHub" },
                  { icon: "LI", label: "LinkedIn" },
                  { icon: "TW", label: "Twitter" },
                  { icon: "DR", label: "Dribbble" },
                ].map((s) => (
                  <motion.button
                    key={s.label}
                    whileHover={{ y: -4, scale: 1.1 }}
                    className="w-10 h-10 font-mono text-xs font-bold flex items-center justify-center border"
                    style={{
                      borderColor: NEON_GREEN + "30",
                      color: NEON_GREEN,
                      background: "rgba(0,255,157,0.04)",
                    }}
                    title={s.label}
                  >
                    {s.icon}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Terminal />
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mt-5">
              {[["5+", "Years Exp"], ["40+", "Projects"], ["15+", "Clients"]].map(([n, l]) => (
                <div
                  key={l}
                  className="text-center py-4 rounded-lg"
                  style={{ background: "rgba(0,255,157,0.04)", border: `1px solid ${NEON_GREEN}20` }}
                >
                  <GlowText className="block text-2xl font-black font-mono">{n}</GlowText>
                  <span className="text-xs text-gray-500 tracking-wider uppercase font-mono">{l}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
const TECH_BADGES = ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "Redis", "Docker", "AWS", "GraphQL", "Prisma", "Tailwind"];

function About() {
  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${NEON_PINK}10 0%, transparent 70%)` }} />
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-sm" style={{ color: NEON_GREEN }}>02.</span>
            <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight">WHO <GlowText>I AM</GlowText></h2>
            <span className="h-px flex-1" style={{ background: `linear-gradient(to right, ${NEON_GREEN}40, transparent)` }} />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          <Reveal delay={0.1} >
            <div className="md:col-span-2">
              {/* Avatar card */}
              <div
                className="relative w-full max-w-xs mx-auto rounded-2xl overflow-hidden"
                style={{ border: `2px solid ${NEON_GREEN}40`, boxShadow: `0 0 60px ${NEON_GREEN}20, 0 0 120px ${NEON_GREEN}10` }}
              >
                <div className="aspect-square flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, #0a0a0f 0%, #0d1a12 100%)` }}>
                  <div className="text-center">
                    <div className="text-8xl mb-4">👨‍💻</div>
                    <GlowText className="font-mono text-sm tracking-widest">ARYA VALERIAN</GlowText>
                  </div>
                </div>
                {/* Scan line effect */}
                <motion.div
                  className="absolute left-0 right-0 h-0.5 pointer-events-none"
                  style={{ background: `linear-gradient(to right, transparent, ${NEON_GREEN}60, transparent)` }}
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              </div>
              {/* Status badge */}
              <div className="mt-4 flex items-center justify-center gap-2 font-mono text-sm">
                <motion.span
                  className="w-2 h-2 rounded-full"
                  style={{ background: NEON_GREEN, boxShadow: `0 0 8px ${NEON_GREEN}` }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span style={{ color: NEON_GREEN }}>Available for new projects</span>
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-3 space-y-6">
            <Reveal delay={0.2}>
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a full-stack developer with 5+ years of experience building scalable web applications.
                I live at the intersection of design and engineering, obsessing over performance, clean
                architecture, and experiences that feel inevitable.
              </p>
              <p className="text-gray-400 leading-relaxed mt-4">
                Previously at early-stage startups and product agencies. I've shipped SaaS platforms,
                real-time collaborative tools, and high-traffic e-commerce systems. I believe code
                is a craft — every PR is a chance to do it right.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <blockquote
                className="border-l-2 pl-6 py-2 my-6 font-mono italic"
                style={{ borderColor: NEON_CYAN, color: NEON_CYAN }}
              >
                "Ship fast, break nothing, refactor mercilessly."
              </blockquote>
            </Reveal>

            <Reveal delay={0.4}>
              <div>
                <div className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: NEON_GREEN }}>
                  // TECH I WORK WITH
                </div>
                <div className="flex flex-wrap gap-2">
                  {TECH_BADGES.map((b, i) => (
                    <motion.span
                      key={b}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.08 }}
                      className="px-3 py-1 font-mono text-xs rounded"
                      style={{
                        background: "rgba(0,255,157,0.06)",
                        border: `1px solid ${NEON_GREEN}30`,
                        color: NEON_GREEN,
                      }}
                    >
                      {b}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────
const SKILL_GROUPS = [
  {
    title: "Frontend",
    icon: "⬡",
    color: NEON_GREEN,
    skills: [
      { name: "React / Next.js", pct: 95 },
      { name: "TypeScript", pct: 90 },
      { name: "Tailwind / CSS", pct: 92 },
      { name: "Framer Motion", pct: 80 },
    ],
  },
  {
    title: "Backend",
    icon: "⬡",
    color: NEON_CYAN,
    skills: [
      { name: "Node.js / Express", pct: 90 },
      { name: "Python / FastAPI", pct: 82 },
      { name: "GraphQL", pct: 78 },
      { name: "REST APIs", pct: 95 },
    ],
  },
  {
    title: "Database",
    icon: "⬡",
    color: NEON_PINK,
    skills: [
      { name: "PostgreSQL", pct: 88 },
      { name: "MongoDB", pct: 80 },
      { name: "Redis", pct: 75 },
      { name: "Prisma ORM", pct: 85 },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "⬡",
    color: "#ffb800",
    skills: [
      { name: "Docker / K8s", pct: 78 },
      { name: "AWS / Vercel", pct: 82 },
      { name: "Git / CI-CD", pct: 90 },
      { name: "Linux / Bash", pct: 80 },
    ],
  },
];

function SkillBar({ name, pct, color, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-xs text-gray-400">{name}</span>
        <span className="font-mono text-xs" style={{ color }}>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: color, boxShadow: `0 0 8px ${color}80` }}
        />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${NEON_CYAN}08 0%, transparent 70%)` }} />
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-sm" style={{ color: NEON_GREEN }}>03.</span>
            <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight">MY <GlowText color={NEON_CYAN}>STACK</GlowText></h2>
            <span className="h-px flex-1" style={{ background: `linear-gradient(to right, ${NEON_CYAN}40, transparent)` }} />
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.1}>
              <motion.div
                whileHover={{ y: -6, boxShadow: `0 0 40px ${g.color}20` }}
                className="rounded-xl p-6 h-full"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: `1px solid ${g.color}20`,
                  transition: "all 0.3s ease",
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xl" style={{ color: g.color, textShadow: `0 0 12px ${g.color}` }}>{g.icon}</span>
                  <span className="font-mono font-bold tracking-widest text-sm uppercase" style={{ color: g.color }}>{g.title}</span>
                </div>
                {g.skills.map((s, i) => (
                  <SkillBar key={s.name} {...s} color={g.color} delay={gi * 0.1 + i * 0.1} />
                ))}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    num: "01",
    cat: "Full Stack",
    title: "NexusChat",
    desc: "Real-time collaborative workspace with AI-powered summaries, multi-channel messaging, and end-to-end encryption for 10k+ concurrent users.",
    tech: ["Next.js", "Socket.io", "Redis", "PostgreSQL"],
    color: NEON_GREEN,
  },
  {
    num: "02",
    cat: "Frontend",
    title: "QuantumUI",
    desc: "Open-source React component library with 60+ production-ready components, full TypeScript support, and accessibility-first design system.",
    tech: ["React", "TypeScript", "Storybook", "Vitest"],
    color: NEON_CYAN,
  },
  {
    num: "03",
    cat: "Backend",
    title: "DataForge API",
    desc: "High-throughput data processing pipeline handling 2M+ events/day with real-time analytics dashboards and automated alerting.",
    tech: ["Node.js", "Kafka", "ClickHouse", "Docker"],
    color: NEON_PINK,
  },
  {
    num: "04",
    cat: "Full Stack",
    title: "ShopCore",
    desc: "Headless e-commerce platform with AI recommendation engine, inventory management, and Stripe-powered multi-currency checkout.",
    tech: ["Next.js", "Prisma", "Stripe", "AWS"],
    color: NEON_GREEN,
  },
  {
    num: "05",
    cat: "Frontend",
    title: "FlowBoard",
    desc: "Drag-and-drop project management tool with real-time syncing, Gantt charts, and deep Notion/Linear integrations.",
    tech: ["React", "DnD Kit", "GraphQL", "Framer"],
    color: NEON_CYAN,
  },
  {
    num: "06",
    cat: "Backend",
    title: "AuthVault",
    desc: "Battle-tested authentication service with OAuth 2.0, passkeys, rate-limiting, and full audit logging for enterprise clients.",
    tech: ["Node.js", "Redis", "JWT", "PostgreSQL"],
    color: NEON_PINK,
  },
];

const FILTERS = ["All", "Full Stack", "Frontend", "Backend"];

function Projects() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === active);

  return (
    <section id="projects" className="py-28 px-6 relative">
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${NEON_GREEN}08 0%, transparent 70%)` }} />
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-sm" style={{ color: NEON_GREEN }}>04.</span>
            <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight">MY <GlowText>WORK</GlowText></h2>
            <span className="h-px flex-1" style={{ background: `linear-gradient(to right, ${NEON_GREEN}40, transparent)` }} />
          </div>
          <div className="flex flex-wrap gap-3 mb-12">
            {FILTERS.map((f) => (
              <motion.button
                key={f}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActive(f)}
                className="px-5 py-2 font-mono text-xs tracking-widest uppercase rounded"
                style={{
                  background: active === f ? NEON_GREEN : "rgba(0,255,157,0.05)",
                  color: active === f ? "#000" : NEON_GREEN,
                  border: `1px solid ${NEON_GREEN}${active === f ? "ff" : "30"}`,
                  boxShadow: active === f ? `0 0 20px ${NEON_GREEN}50` : "none",
                  transition: "all 0.2s",
                }}
              >
                {f}
              </motion.button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((p, i) => (
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, boxShadow: `0 8px 48px ${p.color}25` }}
                className="rounded-xl p-6 cursor-pointer group"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: `1px solid rgba(255,255,255,0.06)`,
                  transition: "all 0.3s ease",
                }}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-3xl font-black" style={{ color: p.color + "30" }}>{p.num}</span>
                  <span
                    className="font-mono text-xs px-2.5 py-1 rounded tracking-wider"
                    style={{ background: p.color + "15", color: p.color, border: `1px solid ${p.color}30` }}
                  >
                    {p.cat}
                  </span>
                </div>
                <h3 className="text-xl font-black text-white mb-2 tracking-tight group-hover:transition-all"
                  style={{ transition: "color 0.2s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = p.color}
                  onMouseLeave={(e) => e.currentTarget.style.color = "white"}
                >
                  {p.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2 py-0.5 rounded"
                      style={{ background: "rgba(255,255,255,0.04)", color: "#666", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {/* Arrow indicator */}
                <div className="mt-5 flex items-center gap-2 font-mono text-xs" style={{ color: p.color + "60" }}>
                  <motion.span
                    className="inline-block"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                  <span>View Case Study</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.03)",
    border: `1px solid rgba(255,255,255,0.08)`,
    color: "white",
    borderRadius: 8,
    fontFamily: "monospace",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  const focusStyle = {
    borderColor: NEON_GREEN + "60",
    boxShadow: `0 0 0 3px ${NEON_GREEN}10`,
  };

  const CONTACTS = [
    { icon: "📧", label: "Email", value: "arya@valerian.dev", color: NEON_GREEN },
    { icon: "🐙", label: "GitHub", value: "github.com/aryavalerian", color: NEON_CYAN },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/aryavalerian", color: NEON_PINK },
  ];

  return (
    <section id="contact" className="py-28 px-6 relative">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center bottom, ${NEON_GREEN}06 0%, transparent 60%)` }} />
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-sm" style={{ color: NEON_GREEN }}>05.</span>
            <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight">GET IN <GlowText>TOUCH</GlowText></h2>
            <span className="h-px flex-1" style={{ background: `linear-gradient(to right, ${NEON_GREEN}40, transparent)` }} />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <Reveal delay={0.1}>
              <p className="text-gray-400 leading-relaxed mb-8">
                Got a project in mind, a role that fits, or just want to geek out about tech?
                My inbox is always open. I respond within 24 hours.
              </p>
              <div className="space-y-4">
                {CONTACTS.map((c) => (
                  <motion.div
                    key={c.label}
                    whileHover={{ x: 8, boxShadow: `0 0 24px ${c.color}15` }}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: `1px solid ${c.color}20`,
                      transition: "all 0.2s",
                    }}
                  >
                    <span className="text-2xl">{c.icon}</span>
                    <div>
                      <div className="font-mono text-xs uppercase tracking-widest mb-0.5" style={{ color: c.color }}>{c.label}</div>
                      <div className="text-gray-300 text-sm font-mono">{c.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: "name", placeholder: "Your Name", type: "text" },
                { key: "email", placeholder: "your@email.com", type: "email" },
              ].map(({ key, placeholder, type }) => (
                <input
                  key={key}
                  type={type}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required
                  className="w-full px-4 py-3"
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
                />
              ))}
              <textarea
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-3 resize-none"
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 font-mono font-bold tracking-widest uppercase text-sm rounded-lg"
                style={{
                  background: sent ? "#1a3320" : NEON_GREEN,
                  color: sent ? NEON_GREEN : "#000",
                  boxShadow: `0 0 32px ${NEON_GREEN}${sent ? "30" : "50"}`,
                  border: sent ? `1px solid ${NEON_GREEN}40` : "none",
                  transition: "all 0.3s",
                }}
              >
                {sent ? "✓ MESSAGE SENT!" : "SEND MESSAGE →"}
              </motion.button>
            </form>
          </Reveal>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <GlowText className="font-mono text-lg font-black">&lt;ARYA VALERIAN/&gt;</GlowText>
          <div className="font-mono text-xs text-gray-600 text-center">
            © {new Date().getFullYear()} · Designed & Built by Arya Valerian · Jakarta, Indonesia
          </div>
          <div className="font-mono text-xs" style={{ color: NEON_GREEN + "60" }}>
            Made with ☕ + 💚
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  // Custom cursor glow
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  useEffect(() => {
    const m = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);

  return (
    <div style={{ background: BG, minHeight: "100vh", fontFamily: "'Courier New', monospace", color: "white" }}>
      {/* Cursor glow */}
      <div
        className="fixed pointer-events-none z-50 rounded-full"
        style={{
          left: cursor.x - 200,
          top: cursor.y - 200,
          width: 400,
          height: 400,
          background: `radial-gradient(circle, ${NEON_GREEN}06 0%, transparent 70%)`,
          transition: "left 0.1s ease, top 0.1s ease",
        }}
      />
      <GridBg />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
