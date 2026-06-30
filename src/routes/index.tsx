import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, MapPin, FileText, ExternalLink, Sparkles, Award,
  GraduationCap, Briefcase, Code2, Cpu, Database, Globe, Languages as LangIcon,
  Trophy, Star, ArrowUpRight, Heart,
} from "lucide-react";

import heroPortraitAsset from "@/assets/aima-banner.png.asset.json";
import certCipAsset from "@/assets/cert-cip.png.asset.json";
import certCs50xAsset from "@/assets/cert-cs50x.png.asset.json";
import certInternshipAsset from "@/assets/cert-internship.png.asset.json";
import certHpLifeAsset from "@/assets/cert-hplife.png.asset.json";
import certWpBridgeAsset from "@/assets/cert-wpbridge.png.asset.json";
import certWorkshopAsset from "@/assets/cert-workshop.png.asset.json";
import projChat from "@/assets/proj-chat.jpg";
import projFinance from "@/assets/proj-finance.jpg";
import projAi from "@/assets/proj-ai.jpg";
import projEcommerce from "@/assets/proj-ecommerce.jpg";
import projHr from "@/assets/proj-hr.jpg";
import projHospital from "@/assets/proj-hospital.jpg";
import projGallery from "@/assets/proj-gallery.jpg";
import projWeather from "@/assets/proj-weather.jpg";
import projCyber from "@/assets/proj-cyber.jpg";
import projPark from "@/assets/proj-park.jpg";
import projResume from "@/assets/proj-resume.jpg";

const heroPortrait = heroPortraitAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aima Muzammil — Full-Stack Developer & AI Explorer" },
      {
        name: "description",
        content:
          "Portfolio of Aima Muzammil — BCS undergraduate, Full-Stack Developer, CS50x '26 and Stanford Code in Place '26 learner, building modern web and AI projects.",
      },
      { property: "og:title", content: "Aima Muzammil — Full-Stack Developer" },
      { property: "og:description", content: "Web, AI and full-stack projects from Faisalabad, Pakistan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const LINKS = {
  github: "https://github.com/AimaMuzammil",
  linkedin: "https://www.linkedin.com/in/aima-muzammil-45ba25364/",
  devpost: "https://devpost.com/aimamuzammil102",
  kaggle: "https://www.kaggle.com/aimamuzammil",
  email: "mailto:aimamuzammil102@gmail.com",
  cv: "https://docs.google.com/document/d/1mGYS42gB6VhmkSGOnKSGMCRmB_MaHBCV/edit?usp=sharing&ouid=117211353393683756645&rtpof=true&sd=true",
};

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certs", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
};

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <BackgroundAurora />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Honors />
      <LanguagesSection />
      <Contact />
      <Footer />
    </div>
  );
}

function BackgroundAurora() {
  return (
    <div className="fixed inset-0 -z-10 bg-aurora pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,oklch(0.35_0.15_295/0.4),transparent_60%)]" />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold text-sm">
            A
          </span>
          <span className="font-display font-semibold tracking-tight hidden sm:block">
            Aima<span className="text-muted-foreground"> Muzammil</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="hover:text-foreground transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={LINKS.cv}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-xs font-semibold hover:opacity-90 transition"
        >
          <FileText className="w-3.5 h-3.5" /> Resume
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-16 pb-24 lg:pt-28 lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full glass-card px-3 py-1.5 text-xs text-muted-foreground mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Available for collaborations & internships
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            Building the web,
            <br />
            <span className="text-gradient">one project</span>
            <br />
            at a time.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            I'm <span className="text-foreground font-medium">Aima Muzammil</span> — a BCS
            undergraduate and full-stack developer from Faisalabad. I build web apps with the
            MERN stack, explore AI &amp; generative tools, and learn at{" "}
            <span className="text-foreground">CS50x</span> &amp;{" "}
            <span className="text-foreground">Stanford Code in Place</span>.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[oklch(0.78_0.18_330)] text-primary-foreground px-6 py-3 font-semibold shadow-[var(--shadow-glow)] hover:scale-[1.02] transition"
            >
              View my work <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={LINKS.email}
              className="inline-flex items-center gap-2 rounded-full glass-card px-6 py-3 font-semibold hover:bg-white/5 transition"
            >
              <Mail className="w-4 h-4" /> Get in touch
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5 text-muted-foreground">
            <SocialLink href={LINKS.github} icon={<Github className="w-4 h-4" />} label="GitHub" />
            <SocialLink href={LINKS.linkedin} icon={<Linkedin className="w-4 h-4" />} label="LinkedIn" />
            <SocialLink href={LINKS.devpost} icon={<Code2 className="w-4 h-4" />} label="Devpost" />
            <SocialLink href={LINKS.kaggle} icon={<Database className="w-4 h-4" />} label="Kaggle" />
            <span className="inline-flex items-center gap-1.5 text-xs ml-2">
              <MapPin className="w-3.5 h-3.5" /> Faisalabad, Pakistan
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative"
        >
          <div className="absolute -inset-8 bg-gradient-to-tr from-primary/40 via-accent/30 to-transparent blur-3xl rounded-full" />
          <div className="relative rounded-[2rem] overflow-hidden glow-violet">
            <img
              src={heroPortrait}
              alt="Photo of Aima Muzammil"
              width={1024}
              height={1024}
              className="w-full aspect-square object-cover block"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
              <div className="glass-card rounded-2xl px-4 py-3">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Currently</div>
                <div className="text-sm font-semibold">BCS @ UAF · CS50x '26</div>
              </div>
              <div className="glass-card rounded-2xl w-12 h-12 grid place-items-center">
                <Sparkles className="w-5 h-5 text-accent" />
              </div>
            </div>
          </div>
          <FloatingBadge className="-top-4 -left-4" delay={0.6}>
            <Trophy className="w-4 h-4 text-accent" /> 85/90 CSS Test
          </FloatingBadge>
          <FloatingBadge className="-bottom-4 -right-2" delay={0.9}>
            <Star className="w-4 h-4 text-accent" /> 10/10 CS50x Puzzle Day
          </FloatingBadge>
        </motion.div>
      </div>

      <Marquee />
    </section>
  );
}

function FloatingBadge({
  children, className = "", delay = 0,
}: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className={`absolute glass-card rounded-full px-3 py-2 text-xs font-medium flex items-center gap-1.5 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid place-items-center w-9 h-9 rounded-full glass-card hover:text-foreground hover:bg-white/10 transition"
    >
      {icon}
    </a>
  );
}

function Marquee() {
  const items = [
    "MERN Stack", "React", "Next.js", "TypeScript", "Node.js", "Python",
    "Tailwind CSS", "MongoDB", "Firebase", "C++", "DSA", "Generative AI",
    "Socket.io", "Zustand", "SQLite",
  ];
  return (
    <div className="mt-20 border-y border-border/40 py-5 overflow-hidden">
      <motion.div
        className="flex gap-12 whitespace-nowrap text-sm font-medium text-muted-foreground"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items, ...items].map((i, idx) => (
          <span key={idx} className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> {i}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <motion.div {...fadeUp} className="max-w-2xl mb-12">
      <div className="text-xs uppercase tracking-[0.2em] text-accent mb-3 font-semibold">{kicker}</div>
      <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground text-lg leading-relaxed">{sub}</p>}
    </motion.div>
  );
}

function About() {
  const stats = [
    { v: "20+", l: "Projects shipped" },
    { v: "6", l: "Certifications" },
    { v: "2026", l: "CS50x & CIP cohort" },
    { v: "iCodeGuru", l: "Community moderator" },
  ];
  return (
    <section id="about" className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
        <SectionTitle
          kicker="About me"
          title="Curious mind, full-stack hands."
        />
        <motion.div {...fadeUp} className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm a BCS undergraduate at the <span className="text-foreground">University of Agriculture, Faisalabad</span>,
            and an aspiring full-stack developer with a deep love for building things that work
            beautifully on both sides of the screen.
          </p>
          <p>
            My focus is the modern web — <span className="text-foreground">MERN</span>,{" "}
            <span className="text-foreground">TypeScript</span>, and a growing toolkit of AI-powered
            workflows. I sharpen my problem-solving through Data Structures &amp; Algorithms and learn
            from the best at <span className="text-foreground">CS50x (Harvard)</span> and{" "}
            <span className="text-foreground">Stanford Code in Place</span>.
          </p>
          <p>
            Outside the editor, I moderate the <span className="text-foreground">iCodeGuru</span>{" "}
            community, jump into hackathons, and turn ideas into real-world projects.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {stats.map((s) => (
              <div key={s.l} className="glass-card rounded-2xl p-4">
                <div className="text-2xl font-display font-bold text-gradient">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const SKILL_GROUPS = [
  {
    icon: <Code2 className="w-5 h-5" />,
    title: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Daisy UI", "Framer Motion", "HTML5", "CSS3"],
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Socket.io", "JWT Auth", "Zustand"],
  },
  {
    icon: <Database className="w-5 h-5" />,
    title: "Databases",
    items: ["MongoDB", "Firebase / Firestore", "SQLite", "MySQL"],
  },
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: "AI & Tools",
    items: ["Generative AI", "Prompt Engineering", "Python", "Pandas (basics)", "Git & GitHub"],
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: "CS Foundations",
    items: ["Data Structures", "Algorithms", "OOP", "Operating Systems", "DBMS", "C++", "C#"],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Skills"
          title="A toolkit I keep sharpening."
          sub="From pixel-perfect interfaces to APIs, databases and AI experiments — here's the stack I reach for."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((g, i) => (
            <motion.div
              key={g.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="glass-card rounded-3xl p-6 hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 grid place-items-center text-foreground">
                  {g.icon}
                </div>
                <h3 className="font-display font-semibold text-lg">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="text-xs rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-muted-foreground"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    title: "Chat App",
    period: "Feb 2026 – Mar 2026",
    image: projChat,
    description:
      "Real-time messaging app with online status, JWT auth, global state via Zustand and robust error handling on both sides.",
    tags: ["MERN", "Socket.io", "Tailwind", "Daisy UI", "JWT"],
    href: LINKS.github,
    featured: true,
  },
  {
    title: "AI Student Stress & Burnout Analyzer",
    period: "Hackathon Project",
    image: projAi,
    description:
      "A hackathon build that detects early signs of student stress using ML signals and an intuitive dashboard.",
    tags: ["Web Dev", "AI", "Analytics"],
    href: LINKS.devpost,
    featured: true,
  },
  {
    title: "Finance Tracker Web App",
    period: "Nov 2025 – Dec 2025",
    image: projFinance,
    description:
      "Track income, expenses, budgets and savings with a clean dashboard, category-wise charts and real-time updates.",
    tags: ["React", "Charts", "Web App"],
    href: LINKS.github,
    featured: true,
  },
  {
    title: "SixEleven HR Portal",
    period: "Modern HR platform",
    image: projHr,
    description:
      "Dashboard, employee & attendance management, payroll, recruitment pipeline, performance reviews and role-based access.",
    tags: ["React", "Tailwind", "Dashboard"],
    href: LINKS.github,
  },
  {
    title: "CityCare Hospital Management",
    period: "University Project",
    image: projHospital,
    description:
      "Streamlines hospital operations: doctors, departments, scheduling, machinery inventory and contact management.",
    tags: ["Full-Stack", "Healthcare"],
    href: LINKS.github,
  },
  {
    title: "E-Commerce Website",
    period: "DevelopersHub Internship",
    image: projEcommerce,
    description:
      "Responsive front-end e-commerce site with product listings, a working cart system and a modern UI.",
    tags: ["Front-End", "E-Commerce"],
    href: "https://github.com/AimaMuzammil/ecommerce-frontend-design",
  },
  {
    title: "CyberShield — Security Platform",
    period: "Web Platform",
    image: projCyber,
    description:
      "Cybersecurity site with threat prevention, monitoring and compliance content plus interactive Learn More / Read More flows.",
    tags: ["Web", "Cybersecurity"],
    href: LINKS.github,
  },
  {
    title: "Smart City Park Web App",
    period: "Web Application",
    image: projPark,
    description:
      "Interactive park map with categorized zones — walking tracks, benches, playgrounds, parking and facilities.",
    tags: ["Web App", "Maps"],
    href: "https://github.com/AimaMuzammil/City-Park",
  },
  {
    title: "Art Gallery",
    period: "3D Photo Gallery",
    image: projGallery,
    description:
      "Responsive 3D gallery showcasing 50+ images across categories with features, reviews and pricing sections.",
    tags: ["Web Dev", "3D"],
    href: LINKS.github,
  },
  {
    title: "Weather Web App",
    period: "API Project",
    image: projWeather,
    description:
      "Real-time weather with temperature, humidity and a 5-day forecast powered by a public weather API.",
    tags: ["API", "Python"],
    href: LINKS.github,
  },
  {
    title: "Smart Resume Assistant",
    period: "AI Project",
    image: projResume,
    description:
      "Helps users build polished, tailored resumes with AI-suggested improvements in content, structure and formatting.",
    tags: ["AI", "Generative"],
    href: LINKS.github,
  },
  {
    title: "Zombie Survival Web App",
    period: "Full-Stack",
    image: projGallery,
    description:
      "Admin dashboard for managing zombie apocalypse survival operations. React + Vite + Tailwind frontend, Node + Express + SQLite backend.",
    tags: ["Full-Stack", "Dashboard"],
    href: LINKS.github,
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Selected work"
          title="Projects I'm proud of."
          sub="A mix of full-stack apps, hackathon experiments, internships and class projects — all shipped, all real."
        />

        <div className="grid lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 3) * 0.08 }}
              className={`group relative glass-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300 ${
                p.featured ? "lg:col-span-1" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass-card grid place-items-center opacity-0 group-hover:opacity-100 transition">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs text-accent font-medium mb-2">{p.period}</div>
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-gradient">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-wider rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

const EXPERIENCE = [
  {
    role: "Applied Computing Program Participant",
    org: "MIT (Massachusetts Institute of Technology)",
    period: "2026",
    description:
      "Engaging with MIT's online learning ecosystem — exploring applied computing concepts, modern software practices and computational thinking.",
  },
  {
    role: "Moderator",
    org: "iCodeGuru",
    period: "2025 – Present",
    description:
      "Moderating sessions and supporting a global community of learners in programming, AI and open-source.",
  },
  {
    role: "Front End Development Intern",
    org: "DevelopersHub Corporation",
    period: "Dec 2025 – Jan 2026",
    description:
      "Built two real-world projects — an E-Commerce site and a Business Nexus platform. Earned Best Performance Award.",
  },
  {
    role: "Hackathon Participant",
    org: "DEVLAUNCH (WPBrigade)",
    period: "Feb 2026",
    description:
      "Collaborated on innovative web + AI solutions in a high-intensity hackathon environment.",
  },
];

function Experience() {
  return (
    <section id="experience" className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle kicker="Experience" title="Where I've worked & learned." />
        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
          <div className="space-y-10">
            {EXPERIENCE.map((e, i) => (
              <motion.div
                key={e.role}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                className={`relative grid sm:grid-cols-2 gap-6 sm:gap-12 items-start ${
                  i % 2 === 0 ? "" : "sm:[&>div:first-child]:order-2"
                }`}
              >
                <div className="pl-12 sm:pl-0 sm:text-right">
                  <div className="text-xs text-accent font-semibold uppercase tracking-widest">
                    {e.period}
                  </div>
                  <h3 className="font-display text-2xl font-semibold mt-1">{e.role}</h3>
                  <div className="text-muted-foreground">{e.org}</div>
                </div>
                <div className="pl-12 sm:pl-12 relative">
                  <div className="absolute left-2 sm:left-[-9px] top-2 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-accent ring-4 ring-background" />
                  <div className="glass-card rounded-2xl p-5 text-muted-foreground">
                    <Briefcase className="w-4 h-4 text-accent mb-2" />
                    {e.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const items = [
    {
      title: "Bachelor of Computer Science (BCS)",
      org: "University of Agriculture, Faisalabad",
      period: "Aug 2024 – Sep 2028",
      detail:
        "Core CS: C++, SE, DSA, Networking, DBMS, OOP, C# and Operating Systems with multiple hands-on projects.",
    },
    {
      title: "Intermediate, Pre-Medical",
      org: "Punjab Group Of Colleges",
      period: "Nov 2021 – May 2023 · Grade A+",
      detail: "Strong base in science and problem-solving; pivoted into computer science with conviction.",
    },
  ];
  return (
    <section id="education" className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle kicker="Education" title="Always learning, on purpose." />
        <div className="grid md:grid-cols-2 gap-5">
          {items.map((e, i) => (
            <motion.div
              key={e.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.07 }}
              className="glass-card rounded-3xl p-6 hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 grid place-items-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-accent font-semibold">{e.period}</div>
                  <h3 className="font-display text-lg font-semibold mt-1">{e.title}</h3>
                  <div className="text-sm text-muted-foreground">{e.org}</div>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{e.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CERTS = [
  { title: "Code in Place 2026", org: "Stanford University", year: "May 2026", image: certCipAsset.url },
  { title: "CS50x Puzzle Day 2026", org: "Harvard University", year: "2026", image: certCs50xAsset.url },
  { title: "Front End Development Internship", org: "DevelopersHub Corporation", year: "Dec 2025 – Jan 2026", image: certInternshipAsset.url },
  { title: "Data Science & Analytics", org: "HP LIFE · HP Foundation", year: "Feb 2026", image: certHpLifeAsset.url },
  { title: "DEVLAUNCH Hackathon Participant", org: "WPBrigade × iCodeGuru", year: "Feb 2026", image: certWpBridgeAsset.url },
  { title: "Generative AI & New Tech Stack Workshop", org: "CodeBettle", year: "Jan 2026", image: certWorkshopAsset.url },
];

function Certifications() {
  return (
    <section id="certs" className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Certifications"
          title="Verified credentials."
          sub="From Stanford and Harvard programs to hands-on hackathons, internships and AI workshops — every certificate, attached."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTS.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.image}
              target="_blank"
              rel="noreferrer"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 3) * 0.06 }}
              className="group glass-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                <img
                  src={c.image}
                  alt={`${c.title} certificate`}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full glass-card grid place-items-center opacity-0 group-hover:opacity-100 transition">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
              <div className="p-5 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/30 to-primary/20 grid place-items-center shrink-0">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold leading-snug">{c.title}</h4>
                  <div className="text-sm text-muted-foreground">{c.org}</div>
                  <div className="text-xs text-muted-foreground/70 mt-1">{c.year}</div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}


function Honors() {
  return (
    <section className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle kicker="Honors & Awards" title="Moments worth marking." />
        <motion.div {...fadeUp} className="glass-card rounded-3xl p-8 sm:p-10 grid sm:grid-cols-[auto_1fr] gap-6 items-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-accent to-[oklch(0.7_0.2_25)] grid place-items-center shadow-[var(--shadow-glow)]">
            <Trophy className="w-9 h-9 text-accent-foreground" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Nov 2025</div>
            <h3 className="font-display text-2xl font-bold">Certificate of Appreciation — CSS Forum UAF</h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Scored <span className="text-foreground font-semibold">85/90</span> in the Pre-MPT (CSS) Test
              and achieved a distinguished position among participants.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function LanguagesSection() {
  const langs = [
    { name: "Urdu", level: "Native / Bilingual", value: 100 },
    { name: "English", level: "Professional Working Proficiency", value: 85 },
  ];
  return (
    <section className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle kicker="Languages" title="How I communicate." />
        <div className="grid sm:grid-cols-2 gap-5">
          {langs.map((l, i) => (
            <motion.div
              key={l.name}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.1 }}
              className="glass-card rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <LangIcon className="w-5 h-5 text-accent" />
                  <h3 className="font-display text-xl font-semibold">{l.name}</h3>
                </div>
                <span className="text-xs text-muted-foreground">{l.level}</span>
              </div>
              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${l.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          {...fadeUp}
          className="relative glass-card rounded-[2.5rem] p-10 sm:p-16 text-center overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/20 blur-3xl -z-10" />
          <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4">Let's build something</div>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight">
            Have an idea? <span className="text-gradient">Let's talk.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
            I'm open to collaborations, internships and freelance projects. Drop a line and I'll get
            back within a day or two.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a
              href={LINKS.email}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground px-7 py-3 font-semibold shadow-[var(--shadow-glow)] hover:scale-[1.02] transition"
            >
              <Mail className="w-4 h-4" /> aimamuzammil102@gmail.com
            </a>
            <a
              href={LINKS.cv}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass-card px-7 py-3 font-semibold hover:bg-white/5 transition"
            >
              <FileText className="w-4 h-4" /> Download CV <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <SocialPill href={LINKS.github} icon={<Github className="w-4 h-4" />} label="GitHub" />
            <SocialPill href={LINKS.linkedin} icon={<Linkedin className="w-4 h-4" />} label="LinkedIn" />
            <SocialPill href={LINKS.devpost} icon={<Code2 className="w-4 h-4" />} label="Devpost" />
            <SocialPill href={LINKS.kaggle} icon={<Database className="w-4 h-4" />} label="Kaggle" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialPill({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition"
    >
      {icon} {label}
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40 py-10 px-5 sm:px-8 mt-10">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Aima Muzammil. All rights reserved.</div>
        <div className="flex items-center gap-1.5">
          Designed & built with <Heart className="w-3.5 h-3.5 text-accent fill-accent" /> in Faisalabad
        </div>
      </div>
    </footer>
  );
}
