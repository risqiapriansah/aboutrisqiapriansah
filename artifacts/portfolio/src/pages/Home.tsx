import { useState, useEffect } from "react";
import { useInView } from "@/hooks/useInView";
import {
  Menu, X, Download, ArrowRight,
  MapPin, Mail, Linkedin, Phone,
  ChevronLeft, ChevronRight,
} from "lucide-react";

// ── Tool icons ───────────────────────────────────────────────────────────────
import canvaIcon   from "@assets/1_20260622_185741_0000_1782128412092.png";
import figmaIcon   from "@assets/2_20260622_185741_0001_1782128412152.png";
import sheetsIcon  from "@assets/3_20260622_185741_0002_1782128412175.png";
import excelIcon   from "@assets/4_20260622_185741_0003_1782128412197.png";
import wordIcon    from "@assets/5_20260622_185741_0004_1782128412222.png";
import capcutIcon  from "@assets/9_20260622_185742_0008_1782128444351.png";
import trelloIcon  from "@assets/7_20260622_185741_0006_1782128459254.png";
import notionIcon  from "@assets/6_20260622_185741_0005_1782128459316.png";
import mediumIcon  from "@assets/8_20260622_185742_0007_1782128459377.png";

// ── Mentor photos ────────────────────────────────────────────────────────────
import tasyaPhoto   from "@assets/Screenshot_2026-06-07-10-35-42-309_com.linkedin.android-edit_1_1782128487368.jpg";
import aisyaPhoto   from "@assets/Screenshot_2026-06-07-10-35-06-162_com.linkedin.android-edit_1_1782128487429.jpg";
import jessicaPhoto from "@assets/Screenshot_2026-06-07-10-36-07-505_com.linkedin.android-edit_1_1782128487460.jpg";
import tgrPhoto     from "@assets/Screenshot_2026-06-07-10-36-28-522_com.linkedin.android-edit_1_1782128487497.jpg";

// ── Project photos ───────────────────────────────────────────────────────────
import projUrology  from "@assets/Screenshot_2026-06-22-19-52-28-811_com.google.android.apps.doc_1782129634788.png";
import projGaiavera from "@assets/Screenshot_2026-06-22-19-52-54-730_com.google.android.apps.doc_1782129634857.png";
import projSunflower from "@assets/Screenshot_2026-06-22-19-54-19-259_com.google.android.apps.doc_1782129634884.png";
import projStory    from "@assets/Screenshot_2026-06-22-19-55-24-352_com.google.android.apps.doc_1782129634912.png";
import projKKN      from "@assets/Screenshot_2026-06-22-19-54-45-187_com.google.android.apps.doc_1782129634938.png";
import projPojok    from "@assets/Screenshot_2026-06-22-19-53-21-413_com.google.android.apps.doc_1782129634963.png";
import projAdmin    from "@assets/Screenshot_2026-06-22-19-56-59-303_com.google.android.apps.doc_1782129634984.png";
import projTGR      from "@assets/Screenshot_2026-06-22-19-56-06-788_com.google.android.apps.doc_1782129635005.png";

// ── PALETTE ──────────────────────────────────────────────────────────────────
const P1 = "#355872";   // dark navy-blue
const P2 = "#7AAACE";   // medium cornflower
const P3 = "#9CD5FF";   // light sky blue
const P4 = "#F7F8F0";   // off-white/cream
const P1D = "#26404f";  // darker p1 for hover

// ── DATA ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

const SOFT_SKILLS = [
  "Adaptable", "Meticulous", "Time Management",
  "Teamwork", "Fast Learner", "Communication", "Detail-Oriented",
];

const TOOLS = [
  { name: "Canva",       icon: canvaIcon,  bg: "#f0f8ff" },
  { name: "Figma",       icon: figmaIcon,  bg: "#fff5f5" },
  { name: "Spreadsheets",icon: sheetsIcon, bg: "#f0fff8" },
  { name: "Ms. Excel",   icon: excelIcon,  bg: "#f0fff4" },
  { name: "Ms. Word",    icon: wordIcon,   bg: "#f0f5ff" },
  { name: "Capcut",      icon: capcutIcon, bg: "#f4f4f4" },
  { name: "Trello",      icon: trelloIcon, bg: "#f0f5ff" },
  { name: "Notion",      icon: notionIcon, bg: "#f4f4f4" },
  { name: "Medium",      icon: mediumIcon, bg: "#f4f4f4" },
];

const PROJECTS = [
  {
    id: 1, tag: "SOCIAL MEDIA DESIGN", tagColor: P1, tagBg: "#e8f1f8",
    title: "Urology Expert Social Media Campaign",
    shortDesc: "Designing engaging social media content to promote urological health awareness and medical services.",
    fullDesc: "Designing engaging social media content to promote urological health awareness and medical services.",
    role: "Graphic Designer Intern", duration: "3 Months",
    photo: projUrology, link: null, category: "Social Media Design",
  },
  {
    id: 2, tag: "SOCIAL MEDIA DESIGN", tagColor: P1, tagBg: "#e8f1f8",
    title: "Gaiavera Product Marketing Campaign",
    shortDesc: "A visual branding and marketing campaign for Gaiavera Aloe Vera Gel.",
    fullDesc: "A visual branding and marketing campaign for Gaiavera Aloe Vera Gel.",
    role: "Graphic Designer Intern", duration: "3 Months",
    photo: projGaiavera, link: null, category: "Social Media Design",
  },
  {
    id: 3, tag: "COLLEGE PROJECT", tagColor: "#5a3a7e", tagBg: "#f3eeff",
    title: "Sunflower Nails Booking Platform",
    shortDesc: "A user-friendly website prototype that helps customers browse nail art catalogs, schedule appointments, and manage bookings effortlessly.",
    fullDesc: "A user-friendly website prototype that helps customers browse nail art catalogs, schedule appointments, and manage bookings effortlessly.",
    role: "Group Leader & Editor", duration: "1 Month",
    photo: projSunflower, link: null, category: "College Project",
  },
  {
    id: 4, tag: "OTHER", tagColor: "#6b4c0f", tagBg: "#fdf5e0",
    title: "Published Short Story Collection",
    shortDesc: "Three short stories selected and published in anthology books by three different independent publishers.",
    fullDesc: "Three short stories selected and published in anthology books by three different independent publishers.",
    role: "Writer", duration: "Lifetime",
    photo: projStory, link: null, category: "Other",
  },
  {
    id: 5, tag: "COLLEGE PROJECT", tagColor: "#5a3a7e", tagBg: "#f3eeff",
    title: "KKN Anaiwoi Creative Documentation",
    shortDesc: "Managing publication, documentation, and creative design to strengthen the visibility and communication of KKN activities.",
    fullDesc: "Managing publication, documentation, and creative design to strengthen the visibility and communication of KKN activities.",
    role: "PDD", duration: "1 Month",
    photo: projKKN, link: null, category: "College Project",
  },
  {
    id: 6, tag: "SOCIAL MEDIA DESIGN", tagColor: P1, tagBg: "#e8f1f8",
    title: "Pojok Mejakursi Educational Content Design",
    shortDesc: "Creating engaging visual content to support final-year students in learning, career preparation, and academic development.",
    fullDesc: "Creating engaging visual content to support final-year students in learning, career preparation, and academic development.",
    role: "Content Designer", duration: "3 Months",
    photo: projPojok, link: null, category: "Social Media Design",
  },
  {
    id: 7, tag: "ADMINISTRATION", tagColor: "#0e5c72", tagBg: "#e6f6fb",
    title: "Digital Office Administration Project",
    shortDesc: "Dummy project containing correspondence and record keeping tasks as well as creating an administration dashboard.",
    fullDesc: "Dummy project containing correspondence and record keeping tasks as well as creating an administration dashboard.",
    role: "Staff Administrasi", duration: "Lifetime",
    photo: projAdmin, link: null, category: "Administration",
  },
  {
    id: 8, tag: "ARTICLES", tagColor: "#7a3310", tagBg: "#fef0e7",
    title: "Traditional Games & Parenting Initiative",
    shortDesc: "Creating educational website article that encourages family engagement through traditional games and parenting insights.",
    fullDesc: "Creating educational website article that encourages family engagement through traditional games and parenting insights.",
    role: "Website Content Writer", duration: "1 Year",
    photo: projTGR, link: null, category: "Articles",
  },
];

const CATEGORIES = ["All", "Social Media Design", "Articles", "College Project", "Administration", "Other"];

const EXPERIENCES = [
  { period: "Des 2024 – Nov 2025", title: "Website Content Writer",    company: "Traditional Games Return",        type: "Volunteer",   side: "right" },
  { period: "Apr 2025 – July 2025", title: "Graphic Designer Intern",   company: "ScaleUpUKM",                      type: "Internship",  side: "left"  },
  { period: "Apr 2025 – July 2025", title: "Graphic Designer Intern",   company: "PT. Agro Mulia Internasional",    type: "Internship",  side: "right" },
  { period: "Des 2024 – Mar 2025",  title: "Graphic Designer",          company: "PT. Solusi Administrasi Hukum",   type: "Internship",  side: "left"  },
  { period: "Jan 2025 – Mar 2025",  title: "Social Media Specialist",   company: "Komunitas Divija",                type: "Volunteer",   side: "right" },
  { period: "Okt 2024 – Des 2024",  title: "Creative And Design",       company: "Komunitas Divija",                type: "Volunteer",   side: "left"  },
  { period: "Jun 2024 – Sept 2024", title: "Content Designer",          company: "PT. Pojok Mejakursi Edukasi",     type: "Internship",  side: "right" },
];

const TESTIMONIALS = [
  {
    name: "Tasya Augustiya",
    role: "CEO of Pojok MejaKursi",
    text: "Beyond his technical skills, Risqi consistently delivered high-quality work, managed progress effectively in weekly meetings, and maintained a strong alignment with our brand identity. His ability to translate ideas into compelling visuals makes him a valuable asset to any creative or marketing team. I highly recommend him for roles in content design, branding, and social media marketing!",
    photo: tasyaPhoto,
  },
  {
    name: "Aisyaaliy Prianto",
    role: "Ex-Manager Divija Creative And Design Division",
    text: "Risqi is proactive, he's often proposing fresh ideas and innovative improvements that substantially enrich our deliverables. He's also demonstrated openness to feedback, utilizing it as an opportunity to continuously grow and refine his work. In addition, his commitment to timelines and profesionalism ensures all tasks are completed to a high standard of quality.",
    photo: aisyaPhoto,
  },
  {
    name: "Jessica Veronica Silalahi",
    role: "Ex-Project Manager at IHM Indonesia",
    text: "Throughout his internship, Risqi consistently demonstrated strong creativity, a high sense of responsibility, and impressive design skills for an intern. He effectively translated concepts into engaging visuals that aligned well with the company's brand identity. His designs were not only aesthetically pleasing but also impactful in delivering messages across various digital promotional needs.",
    photo: jessicaPhoto,
  },
  {
    name: "Traditional Games Returns",
    role: "Social Culture Community",
    text: "Risqi adalah pribadi yang tepat waktu, kreatif dan mampu mengemban tanggungjawab menulis. Selama kurang lebih 1 tahun bergabung menjadi penulis www.tgrcampaign.com, Risqi telah menyelesaikan 7 artikel riset tentang permainan tradisional.",
    photo: tgrPhoto,
  },
];

// ── Animate wrapper ───────────────────────────────────────────────────────────

function Animate({ children, direction = "up", delay = 0, className = "" }: {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  className?: string;
}) {
  const { ref, isVisible } = useInView();
  return (
    <div
      ref={ref}
      className={`animate-fade-${direction} ${isVisible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ── Navbar (always visible, light) ───────────────────────────────────────────

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 navbar-solid" data-testid="navbar">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollTo("home")}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm select-none"
            style={{ background: P1 }}
          >
            RA
          </div>
          <span className="font-bold text-lg leading-tight" style={{ color: P1 }}>
            Risqi<br />Apriansah
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm font-medium transition-colors"
              style={{ color: "#4a6070" }}
              onMouseEnter={e => (e.currentTarget.style.color = P1)}
              onMouseLeave={e => (e.currentTarget.style.color = "#4a6070")}
              data-testid={`nav-${link.toLowerCase()}`}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="font-semibold px-5 py-2 rounded-full text-sm text-white transition-opacity hover:opacity-90"
            style={{ background: P1 }}
            data-testid="nav-lets-talk"
          >
            Let's Talk
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          style={{ color: P1 }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div
          className="md:hidden border-t px-6 pb-6 pt-4 flex flex-col gap-4 shadow-lg"
          style={{ background: P4, borderColor: "rgba(53,88,114,0.12)" }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left text-sm font-medium transition-colors"
              style={{ color: "#4a6070" }}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="text-white font-semibold px-5 py-2 rounded-full text-sm w-fit mt-2"
            style={{ background: P1 }}
          >
            Let's Talk
          </button>
        </div>
      )}
    </nav>
  );
}

// ── Hero (light mode) ─────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section id="home" className="hero-light min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-6 pt-28 pb-16 relative z-10">
        <Animate direction="up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px]" style={{ background: P2 }}></div>
            <span
              className="text-sm font-semibold tracking-widest uppercase"
              style={{ color: P2 }}
            >
              Hi👋🏼, You Found Me!!!
            </span>
          </div>
        </Animate>

        <Animate direction="up" delay={100}>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-2" style={{ color: P1 }}>
            Risqi Apriansah.
          </h1>
        </Animate>

        <Animate direction="up" delay={200}>
          <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6" style={{ color: P2 }}>
            Management<br />Graduate
          </h2>
        </Animate>

        <Animate direction="up" delay={350}>
          <p className="text-lg mb-10 max-w-md" style={{ color: "#4a6070" }}>
            Marketing, Customer Service, And Administration Enthusiast
          </p>
        </Animate>

        <Animate direction="up" delay={450}>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 text-white font-semibold px-7 py-3 rounded-full transition-opacity hover:opacity-90"
              style={{ background: P1 }}
              data-testid="btn-view-work"
            >
              View My Work <ArrowRight size={18} />
            </button>
            <a
              href="https://drive.google.com/file/d/1nOPf6d4D4UA3dNu2kPMMyiZtyQeeEE6z/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold px-7 py-3 rounded-full border-2 transition-colors"
              style={{ borderColor: P1, color: P1 }}
              data-testid="btn-resume"
            >
              Resume <Download size={18} />
            </a>
          </div>
        </Animate>
      </div>

      {/* Decorative circles */}
      <div
        className="absolute top-1/3 right-12 w-64 h-64 rounded-full opacity-20 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${P3} 0%, transparent 70%)` }}
      ></div>
      <div
        className="absolute bottom-10 left-1/4 w-40 h-40 rounded-full opacity-15 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${P2} 0%, transparent 70%)` }}
      ></div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="py-20 section-white">
      <div className="max-w-6xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight" style={{ color: P1 }}>
            Driven by <span style={{ color: P2 }}>Strategy</span>,<br />
            Focused on <span style={{ color: P2 }}>Growth</span>.
          </h2>
        </Animate>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <Animate direction="left" delay={100}>
            {/* Profile card */}
            <div className="card-p1 p-8 flex flex-col items-center text-center text-white">
              <div
                className="w-28 h-28 rounded-xl overflow-hidden mb-5 border-2"
                style={{ borderColor: "rgba(156,213,255,0.4)" }}
              >
                <img
                  src="/profile.jpg"
                  alt="Risqi Apriansah"
                  className="w-full h-full object-cover object-top"
                  data-testid="img-profile"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">Risqi Apriansah</h3>
              <p className="text-xs font-mono mb-4" style={{ color: P3 }}>
                Marketing, Customer Service, And Administration Enthusiast
              </p>
              <div
                className="flex items-center gap-2 text-sm px-4 py-2 rounded-full border"
                style={{ borderColor: "rgba(156,213,255,0.3)", color: P3 }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: P3 }}></div>
                Kendari, Indonesia
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {[
                { num: "1+",   label: "Years Experience" },
                { num: "100+", label: "Design Completed" },
                { num: "5+",   label: "Internship & Volunteer" },
              ].map((s, i) => (
                <div key={s.label} className={`card-light p-5 ${i === 2 ? "col-span-2 md:col-span-1" : ""}`}>
                  <div className="text-3xl font-bold mb-1" style={{ color: P1 }}>{s.num}</div>
                  <div className="text-sm" style={{ color: "#8baabb" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </Animate>

          <Animate direction="right" delay={200}>
            <div className="space-y-5 leading-relaxed" style={{ color: "#4a6070" }}>
              <p>
                I'm Risqi Apriansah, a Management graduate from Halu Oleo University (GPA 3.91) with interests in Customer Service, Marketing, and Administrative roles.
              </p>
              <p>
                Through internships, volunteer experiences, and continuous learning, I have developed strong teamwork, communication, and organizational skills. I am familiar with Canva, Figma, and Microsoft Office, and I am always enthusiastic about learning new things and taking on new challenges.
              </p>
              <p className="font-bold" style={{ color: P1 }}>
                My goal is to contribute value while continuously growing both professionally and personally.
              </p>
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

// ── Skills ────────────────────────────────────────────────────────────────────

function SkillsSection() {
  return (
    <section id="skills" className="py-20 section-cream">
      <div className="max-w-6xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: P1 }}>
            What I Use In My Work
          </h2>
        </Animate>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Soft skills – dark card */}
          <Animate direction="left" delay={100}>
            <div className="card-p1 p-8 h-full">
              <div
                className="inline-block text-xs font-semibold px-4 py-1.5 rounded-full mb-3 tracking-widest border"
                style={{ color: P3, borderColor: `${P3}60` }}
              >
                SKILLS
              </div>
              <p className="text-sm mb-8" style={{ color: `${P3}99` }}>Core soft skills I bring to every role</p>
              <ul className="space-y-4">
                {SOFT_SKILLS.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-white">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: P3 }}></div>
                    <span className="text-base">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Animate>

          {/* Tools */}
          <Animate direction="right" delay={200}>
            <div className="card-light p-8 h-full">
              <div
                className="inline-block text-xs font-semibold px-4 py-1.5 rounded-full mb-3 tracking-widest border"
                style={{ color: P1, borderColor: `${P1}40` }}
              >
                TOOLS
              </div>
              <p className="text-sm mb-8" style={{ color: "#8baabb" }}>Apps & platforms I work with daily</p>
              <div className="grid grid-cols-3 gap-5">
                {TOOLS.map((tool) => (
                  <div key={tool.name} className="flex flex-col items-center gap-2">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center overflow-hidden border"
                      style={{ background: tool.bg, borderColor: "#e2eaf0" }}
                    >
                      <img src={tool.icon} alt={tool.name} className="w-9 h-9 object-contain" />
                    </div>
                    <span className="text-xs text-center font-medium" style={{ color: "#4a6070" }}>{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

// ── Projects ──────────────────────────────────────────────────────────────────

function ProjectModal({ project, onClose }: { project: typeof PROJECTS[0]; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(53,88,114,0.45)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl relative overflow-hidden animate-fade-up visible">
        {/* Project photo header */}
        <div className="h-48 w-full overflow-hidden">
          <img
            src={project.photo}
            alt={project.title}
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="p-7">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow transition-colors hover:bg-gray-50"
            style={{ color: P1 }}
          >
            <X size={18} />
          </button>

          <span
            className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{ color: project.tagColor, background: project.tagBg }}
          >
            {project.tag}
          </span>
          <h3 className="font-bold text-2xl mt-3 mb-3" style={{ color: P1 }}>{project.title}</h3>
          <p className="text-sm leading-relaxed mb-6" style={{ color: "#4a6070" }}>{project.fullDesc}</p>

          <div className="space-y-3 border-t pt-5" style={{ borderColor: "#e8f1f8" }}>
            <div className="flex gap-3 text-sm">
              <span className="w-24 flex-shrink-0" style={{ color: "#8baabb" }}>Role</span>
              <span className="font-semibold" style={{ color: P1 }}>{project.role}</span>
            </div>
            <div className="flex gap-3 text-sm">
              <span className="w-24 flex-shrink-0" style={{ color: "#8baabb" }}>Duration</span>
              <span className="font-semibold" style={{ color: P1 }}>{project.duration}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

  const filtered = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 section-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-start justify-between gap-6 mb-10">
          <Animate direction="left">
            <h2 className="text-4xl md:text-5xl font-bold" style={{ color: P1 }}>
              Project<br />Gallery
            </h2>
          </Animate>
          <Animate direction="right" delay={100}>
            <div className="flex flex-wrap gap-2 mt-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="text-xs font-semibold px-4 py-2 rounded-full border transition-all"
                  style={
                    activeCategory === cat
                      ? { background: P1, color: "#fff", borderColor: P1 }
                      : { background: "transparent", color: "#4a6070", borderColor: "#c8d8e4" }
                  }
                  data-testid={`filter-${cat.toLowerCase().replace(/ /g, "-")}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Animate>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filtered.map((project, i) => (
            <Animate key={project.id} direction={i % 2 === 0 ? "left" : "right"} delay={i * 80}>
              <div
                className="card-light rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group"
                onClick={() => setSelectedProject(project)}
                data-testid={`card-project-${project.id}`}
              >
                {/* Project photo */}
                <div className="h-44 w-full overflow-hidden">
                  <img
                    src={project.photo}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
                    style={{ color: project.tagColor, background: project.tagBg }}
                  >
                    {project.tag}
                  </span>
                  <h3
                    className="font-bold text-lg mt-2 mb-2 leading-snug transition-colors"
                    style={{ color: P1 }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed line-clamp-2" style={{ color: "#8baabb" }}>
                    {project.shortDesc}
                  </p>
                </div>
              </div>
            </Animate>
          ))}
        </div>

        {/* Download buttons */}
        <Animate direction="up" delay={200}>
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <a
              href="https://drive.google.com/file/d/1tB_5UGqNKyDh7Z40Y29LWgGQlaQB7dUV/view?usp=drivesdk"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-full transition-opacity hover:opacity-90"
              style={{ background: P1 }}
              data-testid="btn-project-administration"
            >
              <Download size={18} /> Project Administration
            </a>
            <a
              href="https://drive.google.com/file/d/1Kl5L5VWjYKZDjtRDpn8t1PiGCYpv5d7R/view?usp=drivesdk"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold px-6 py-3 rounded-full border-2 transition-colors"
              style={{ borderColor: P1, color: P1 }}
              data-testid="btn-project-creative"
            >
              <Download size={18} /> Project Creative
            </a>
          </div>
        </Animate>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}

// ── Experience ────────────────────────────────────────────────────────────────

function ExperienceSection() {
  return (
    <section id="experience" className="py-20 section-cream">
      <div className="max-w-4xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16" style={{ color: P1 }}>
            Internship & Volunteer<br />Experience
          </h2>
        </Animate>

        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-0.5 transform -translate-x-1/2"
            style={{ background: `${P2}40` }}
          ></div>

          <div className="space-y-10">
            {EXPERIENCES.map((exp, i) => (
              <Animate key={i} direction={exp.side === "left" ? "left" : "right"} delay={i * 80}>
                <div className={`relative flex ${exp.side === "left" ? "justify-start pr-[52%]" : "justify-end pl-[52%]"}`}>
                  {/* Dot */}
                  <div
                    className="absolute left-1/2 top-6 w-3 h-3 rounded-full border-2 transform -translate-x-1/2 z-10 shadow-sm"
                    style={{ background: P1, borderColor: P4 }}
                  ></div>

                  <div className="card-light rounded-xl p-5 w-full">
                    <div className="text-xs font-semibold mb-2" style={{ color: P2 }}>{exp.period}</div>
                    <h3 className="font-bold text-lg leading-snug" style={{ color: P1 }}>{exp.title}</h3>
                    <p className="text-sm mt-1 mb-3" style={{ color: "#8baabb" }}>{exp.company}</p>
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={
                        exp.type === "Internship"
                          ? { background: "#e8f1f8", color: P1 }
                          : { background: "#e6f6ff", color: "#2d7ab0" }
                      }
                    >
                      {exp.type}
                    </span>
                  </div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────

function TestimonialSection() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  const t = TESTIMONIALS[current];

  return (
    <section className="py-24 section-white">
      <div className="max-w-4xl mx-auto px-6">
        <Animate direction="up">
          <p
            className="text-center text-xs tracking-[0.3em] uppercase mb-6"
            style={{ color: P2 }}
          >
            MENTOR RECOMMENDATION
          </p>
        </Animate>
        <Animate direction="up" delay={100}>
          <div className="flex justify-center mb-8">
            <div
              className="w-14 h-14 rounded-full border-2 flex items-center justify-center"
              style={{ borderColor: `${P2}40`, background: "#eef6fb" }}
            >
              <svg width="28" height="24" viewBox="0 0 28 24" fill="none">
                <path d="M6 0C2.686 0 0 2.686 0 6v6c0 3.314 2.686 6 6 6h2l-2 6h4l2-6h2V6c0-3.314-2.686-6-6-6zm16 0c-3.314 0-6 2.686-6 6v6c0 3.314 2.686 6 6 6h2l-2 6h4l2-6h2V6c0-3.314-2.686-6-6-6z" fill={P1}/>
              </svg>
            </div>
          </div>
        </Animate>

        <div className="relative flex items-center gap-4 min-h-[220px]">
          <button
            onClick={prev}
            className="flex-shrink-0 w-10 h-10 rounded-full border bg-white flex items-center justify-center shadow-sm transition-colors"
            style={{ borderColor: "#c8d8e4", color: "#8baabb" }}
            data-testid="btn-testimonial-prev"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex-1 text-center">
            <Animate direction="up" delay={50}>
              <p className="text-lg md:text-xl leading-relaxed font-medium mb-8" style={{ color: "#4a6070" }}>
                "{t.text}"
              </p>
            </Animate>
            <Animate direction="up" delay={150}>
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-16 h-16 rounded-full overflow-hidden border-2 shadow-md"
                  style={{ borderColor: `${P2}50` }}
                >
                  <img src={t.photo} alt={t.name} className="w-full h-full object-cover object-center" />
                </div>
                <div>
                  <p className="font-bold text-base" style={{ color: P1 }}>{t.name}</p>
                  <p className="text-sm font-medium" style={{ color: P2 }}>{t.role}</p>
                </div>
              </div>
            </Animate>
          </div>

          <button
            onClick={next}
            className="flex-shrink-0 w-10 h-10 rounded-full border bg-white flex items-center justify-center shadow-sm transition-colors"
            style={{ borderColor: "#c8d8e4", color: "#8baabb" }}
            data-testid="btn-testimonial-next"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="h-2 rounded-full transition-all duration-300"
              style={i === current ? { width: 32, background: P1 } : { width: 8, background: "#c8d8e4" }}
              data-testid={`dot-testimonial-${i}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────

const CONTACTS = [
  { icon: <Mail size={22} />,     label: "Email Me",  value: "risqi.smpnh@gmail.com",   href: "mailto:risqi.smpnh@gmail.com" },
  { icon: <MapPin size={22} />,   label: "Location",  value: "Kendari, Indonesia",       href: null },
  { icon: <Linkedin size={22} />, label: "LinkedIn",  value: "Risqi Apriansah",          href: "https://www.linkedin.com/in/risqi-apriansah" },
  { icon: <Phone size={22} />,    label: "WhatsApp",  value: "+62 812 4562 0754",        href: "https://wa.me/6281245620754" },
];

function ContactSection() {
  return (
    <section id="contact" className="py-24" style={{ background: P1 }}>
      <div className="max-w-4xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Let's Build Something{" "}
            <span style={{ color: P3 }}>Great</span>
          </h2>
        </Animate>
        <Animate direction="up" delay={100}>
          <p className="text-center mb-12" style={{ color: `${P3}aa` }}>
            For collaboration or inquiries, please contact and connect me through
          </p>
        </Animate>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CONTACTS.map((c, i) => {
            const inner = (
              <>
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(156,213,255,0.15)", color: P3, border: `1px solid ${P3}30` }}
                >
                  {c.icon}
                </div>
                <div>
                  <p className="text-sm" style={{ color: `${P3}88` }}>{c.label}</p>
                  <p className="font-semibold text-white">{c.value}</p>
                </div>
              </>
            );
            const cls = "flex items-center gap-4 rounded-xl p-5 transition-colors";
            const cardStyle = { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(156,213,255,0.15)" };
            return (
              <Animate key={c.label} direction={i % 2 === 0 ? "left" : "right"} delay={i * 100}>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={cls}
                    style={cardStyle}
                    data-testid={`contact-${c.label.toLowerCase().replace(/ /g, "-")}`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls} style={cardStyle} data-testid={`contact-${c.label.toLowerCase().replace(/ /g, "-")}`}>
                    {inner}
                  </div>
                )}
              </Animate>
            );
          })}
        </div>
      </div>

      <div
        className="max-w-6xl mx-auto px-6 mt-20 pt-6 text-center text-sm"
        style={{ borderTop: "1px solid rgba(156,213,255,0.15)", color: `${P3}66` }}
      >
        © 2025 Risqi Apriansah. All rights reserved.
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <TestimonialSection />
        <ContactSection />
      </main>
    </>
  );
}
