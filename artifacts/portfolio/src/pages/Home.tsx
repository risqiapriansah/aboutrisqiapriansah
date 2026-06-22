import { useState, useEffect } from "react";
import { useInView } from "@/hooks/useInView";
import { Menu, X, Download, ArrowRight, MapPin, Mail, Linkedin, Phone, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

// ── Tool icon imports (from uploaded files) ──────────────────────────────────
import canvaIcon from "@assets/1_20260622_185741_0000_1782128412092.png";
import figmaIcon from "@assets/2_20260622_185741_0001_1782128412152.png";
import sheetsIcon from "@assets/3_20260622_185741_0002_1782128412175.png";
import excelIcon from "@assets/4_20260622_185741_0003_1782128412197.png";
import wordIcon from "@assets/5_20260622_185741_0004_1782128412222.png";
import capcutIcon from "@assets/9_20260622_185742_0008_1782128444351.png";
import trelloIcon from "@assets/7_20260622_185741_0006_1782128459254.png";
import notionIcon from "@assets/6_20260622_185741_0005_1782128459316.png";
import mediumIcon from "@assets/8_20260622_185742_0007_1782128459377.png";

// ── Mentor photo imports ─────────────────────────────────────────────────────
import tasyaPhoto from "@assets/Screenshot_2026-06-07-10-35-42-309_com.linkedin.android-edit_1_1782128487368.jpg";
import aisyaPhoto from "@assets/Screenshot_2026-06-07-10-35-06-162_com.linkedin.android-edit_1_1782128487429.jpg";
import jessicaPhoto from "@assets/Screenshot_2026-06-07-10-36-07-505_com.linkedin.android-edit_1_1782128487460.jpg";
import tgrPhoto from "@assets/Screenshot_2026-06-07-10-36-28-522_com.linkedin.android-edit_1_1782128487497.jpg";

// ── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

const SOFT_SKILLS = [
  "Adaptable",
  "Meticulous",
  "Time Management",
  "Teamwork",
  "Fast Learner",
  "Communication",
  "Detail-Oriented",
];

const TOOLS = [
  { name: "Canva", icon: canvaIcon, bg: "#f0f8ff" },
  { name: "Figma", icon: figmaIcon, bg: "#fff5f5" },
  { name: "Spreadsheets", icon: sheetsIcon, bg: "#f0fff8" },
  { name: "Ms. Excel", icon: excelIcon, bg: "#f0fff4" },
  { name: "Ms. Word", icon: wordIcon, bg: "#f0f4ff" },
  { name: "Capcut", icon: capcutIcon, bg: "#f8f8f8" },
  { name: "Trello", icon: trelloIcon, bg: "#f0f5ff" },
  { name: "Notion", icon: notionIcon, bg: "#f8f8f8" },
  { name: "Medium", icon: mediumIcon, bg: "#f8f8f8" },
];

const PROJECTS = [
  {
    id: 1,
    tag: "SOCIAL MEDIA DESIGN",
    tagColor: "#1d3461",
    tagBg: "#eef3ff",
    title: "Urology Expert Social Media Campaign",
    shortDesc: "Designing engaging social media content to promote urological health awareness and medical services.",
    fullDesc: "Designing engaging social media content to promote urological health awareness and medical services.",
    role: "Graphic Designer Intern",
    duration: "3 Months",
    link: null,
    gradient: "linear-gradient(135deg, #1d3461 0%, #2d4f87 50%, #38bdf8 100%)",
  },
  {
    id: 2,
    tag: "SOCIAL MEDIA DESIGN",
    tagColor: "#1d3461",
    tagBg: "#eef3ff",
    title: "Gaiavera Product Marketing Campaign",
    shortDesc: "A visual branding and marketing campaign for Gaiavera Aloe Vera Gel.",
    fullDesc: "A visual branding and marketing campaign for Gaiavera Aloe Vera Gel.",
    role: "Graphic Designer Intern",
    duration: "3 Months",
    link: null,
    gradient: "linear-gradient(135deg, #10c98f 0%, #1d9e72 50%, #1d3461 100%)",
  },
  {
    id: 3,
    tag: "COLLEGE PROJECT",
    tagColor: "#5b21b6",
    tagBg: "#f5f3ff",
    title: "Sunflower Nails Booking Platform",
    shortDesc: "A user-friendly website prototype that helps customers browse nail art catalogs, schedule appointments, and manage bookings effortlessly.",
    fullDesc: "A user-friendly website prototype that helps customers browse nail art catalogs, schedule appointments, and manage bookings effortlessly.",
    role: "Group Leader & Editor",
    duration: "1 Month",
    link: null,
    gradient: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #f9a8d4 100%)",
  },
  {
    id: 4,
    tag: "OTHER",
    tagColor: "#92400e",
    tagBg: "#fffbeb",
    title: "Published Short Story Collection",
    shortDesc: "Three short stories selected and published in anthology books by three different independent publishers.",
    fullDesc: "Three short stories selected and published in anthology books by three different independent publishers.",
    role: "Writer",
    duration: "Lifetime",
    link: null,
    gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #92400e 100%)",
  },
  {
    id: 5,
    tag: "COLLEGE PROJECT",
    tagColor: "#5b21b6",
    tagBg: "#f5f3ff",
    title: "KKN Anaiwoi Creative Documentation",
    shortDesc: "Managing publication, documentation, and creative design to strengthen the visibility and communication of KKN activities.",
    fullDesc: "Managing publication, documentation, and creative design to strengthen the visibility and communication of KKN activities.",
    role: "PDD",
    duration: "1 Month",
    link: null,
    gradient: "linear-gradient(135deg, #1d3461 0%, #5b21b6 50%, #7c3aed 100%)",
  },
  {
    id: 6,
    tag: "SOCIAL MEDIA DESIGN",
    tagColor: "#1d3461",
    tagBg: "#eef3ff",
    title: "Pojok Mejakursi Educational Content Design",
    shortDesc: "Creating engaging visual content to support final-year students in learning, career preparation, and academic development.",
    fullDesc: "Creating engaging visual content to support final-year students in learning, career preparation, and academic development.",
    role: "Content Designer",
    duration: "3 Months",
    link: null,
    gradient: "linear-gradient(135deg, #0f766e 0%, #10c98f 50%, #6ee7b7 100%)",
  },
  {
    id: 7,
    tag: "ADMINISTRATION",
    tagColor: "#0e7490",
    tagBg: "#ecfeff",
    title: "Digital Office Administration Project",
    shortDesc: "Dummy project containing correspondence and record keeping tasks as well as creating an administration dashboard.",
    fullDesc: "Dummy project containing correspondence and record keeping tasks as well as creating an administration dashboard.",
    role: "Staff Administrasi",
    duration: "Lifetime",
    link: null,
    gradient: "linear-gradient(135deg, #0369a1 0%, #0e7490 50%, #38bdf8 100%)",
  },
  {
    id: 8,
    tag: "ARTICLES",
    tagColor: "#c2410c",
    tagBg: "#fff7ed",
    title: "Traditional Games & Parenting Initiative",
    shortDesc: "Creating educational website article that encourages family engagement through traditional games and parenting insights.",
    fullDesc: "Creating educational website article that encourages family engagement through traditional games and parenting insights.",
    role: "Website Content Writer",
    duration: "1 Year",
    link: null,
    gradient: "linear-gradient(135deg, #f97316 0%, #ef4444 50%, #c2410c 100%)",
  },
];

const CATEGORIES = ["All", "Social Media Design", "Articles", "College Project", "Administration", "Other"];

const CATEGORY_MAP: Record<string, string> = {
  "SOCIAL MEDIA DESIGN": "Social Media Design",
  "COLLEGE PROJECT": "College Project",
  "OTHER": "Other",
  "ADMINISTRATION": "Administration",
  "ARTICLES": "Articles",
};

const EXPERIENCES = [
  { period: "Des 2024 – Nov 2025", title: "Website Content Writer", company: "Traditional Games Return", type: "Volunteer", side: "right" },
  { period: "Apr 2025 – July 2025", title: "Graphic Designer Intern", company: "ScaleUpUKM", type: "Internship", side: "left" },
  { period: "Apr 2025 – July 2025", title: "Graphic Designer Intern", company: "PT. Agro Mulia Internasional", type: "Internship", side: "right" },
  { period: "Des 2024 – Mar 2025", title: "Graphic Designer", company: "PT. Solusi Administrasi Hukum", type: "Internship", side: "left" },
  { period: "Jan 2025 – Mar 2025", title: "Social Media Specialist", company: "Komunitas Divija", type: "Volunteer", side: "right" },
  { period: "Okt 2024 – Des 2024", title: "Creative And Design", company: "Komunitas Divija", type: "Volunteer", side: "left" },
  { period: "Jun 2024 – Sept 2024", title: "Content Designer", company: "PT. Pojok Mejakursi Edukasi", type: "Internship", side: "right" },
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

// ── Animate Wrapper ───────────────────────────────────────────────────────────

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

// ── Navbar ────────────────────────────────────────────────────────────────────

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "navbar-light" : "navbar-transparent"}`}
      data-testid="navbar"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("home")}>
          <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center text-white font-bold text-sm select-none">
            RA
          </div>
          <span className={`font-bold text-lg leading-tight transition-colors ${scrolled ? "text-[#0f1b35]" : "text-white"}`}>
            Risqi<br />Apriansah
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`text-sm font-medium transition-colors hover:text-[#1d3461] ${scrolled ? "text-[#4a5568]" : "text-gray-300"}`}
              data-testid={`nav-${link.toLowerCase()}`}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="bg-[#1d3461] text-white font-semibold px-5 py-2 rounded-full hover:bg-[#253f6e] transition-colors text-sm"
            data-testid="nav-lets-talk"
          >
            Let's Talk
          </button>
        </div>

        <button
          className={`md:hidden transition-colors ${scrolled ? "text-[#0f1b35]" : "text-white"}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 pb-6 pt-4 flex flex-col gap-4 shadow-lg">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-[#4a5568] hover:text-[#1d3461] text-left text-sm font-medium transition-colors"
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="bg-[#1d3461] text-white font-semibold px-5 py-2 rounded-full text-sm w-fit mt-2"
          >
            Let's Talk
          </button>
        </div>
      )}
    </nav>
  );
}

// ── Hero (dark navy for visual impact) ───────────────────────────────────────

function HeroSection() {
  return (
    <section id="home" className="hero-gradient min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16">
        <Animate direction="up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-[#10c98f]"></div>
            <span className="text-gray-400 text-xs uppercase tracking-widest font-medium">Portfolio</span>
          </div>
        </Animate>
        <Animate direction="up" delay={100}>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-2">
            Risqi Apriansah.
          </h1>
        </Animate>
        <Animate direction="up" delay={200}>
          <h2 className="text-5xl md:text-7xl font-bold text-[#10c98f] leading-tight mb-6">
            Management<br />Graduate
          </h2>
        </Animate>
        <Animate direction="up" delay={350}>
          <p className="text-gray-400 text-lg mb-10 max-w-md">
            Marketing, Customer Service, And Administration Enthusiast
          </p>
        </Animate>
        <Animate direction="up" delay={450}>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 bg-[#1d3461] text-white font-semibold px-7 py-3 rounded-full hover:bg-[#253f6e] transition-colors"
              data-testid="btn-view-work"
            >
              View My Work <ArrowRight size={18} />
            </button>
            <a
              href="https://drive.google.com/file/d/1nOPf6d4D4UA3dNu2kPMMyiZtyQeeEE6z/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-gray-500 text-white font-semibold px-7 py-3 rounded-full hover:border-[#1d3461] hover:bg-white/10 transition-colors"
              data-testid="btn-resume"
            >
              Resume <Download size={18} />
            </a>
          </div>
        </Animate>
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="py-20 section-white">
      <div className="max-w-6xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f1b35] mb-12 leading-tight">
            Driven by <span style={{ color: "#1d3461" }}>Strategy</span>,<br />
            Focused on <span style={{ color: "#1d3461" }}>Growth</span>.
          </h2>
        </Animate>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <Animate direction="left" delay={100}>
            <div className="card-navy-solid rounded-2xl p-8 flex flex-col items-center text-center text-white">
              <div className="w-28 h-28 rounded-xl overflow-hidden mb-5 border-2 border-white/20">
                <img
                  src="/profile.jpg"
                  alt="Risqi Apriansah"
                  className="w-full h-full object-cover object-top"
                  data-testid="img-profile"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Risqi Apriansah</h3>
              <p className="text-blue-200 text-xs font-mono mb-4">
                Marketing, Customer Service, And Administration Enthusiast
              </p>
              <div className="flex items-center gap-2 text-blue-200 text-sm border border-white/20 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-[#10c98f] rounded-full"></div>
                Kendari, Indonesia
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              {[
                { num: "1+", label: "Years Experience" },
                { num: "100+", label: "Design Completed" },
                { num: "5+", label: "Internship & Volunteer" },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`card-light p-5 ${i === 2 ? "col-span-2 md:col-span-1" : ""}`}
                >
                  <div className="text-3xl font-bold text-[#1d3461] mb-1">{stat.num}</div>
                  <div className="text-[#94a3b8] text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </Animate>

          <Animate direction="right" delay={200}>
            <div className="space-y-5 text-[#4a5568] leading-relaxed">
              <p>
                I'm Risqi Apriansah, a Management graduate from Halu Oleo University (GPA 3.91) with interests in Customer Service, Marketing, and Administrative roles.
              </p>
              <p>
                Through internships, volunteer experiences, and continuous learning, I have developed strong teamwork, communication, and organizational skills. I am familiar with Canva, Figma, and Microsoft Office, and I am always enthusiastic about learning new things and taking on new challenges.
              </p>
              <p className="font-bold text-[#0f1b35]">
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
    <section id="skills" className="py-20 section-surface">
      <div className="max-w-6xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f1b35] text-center mb-12">
            What I Use In My Work
          </h2>
        </Animate>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Soft Skills */}
          <Animate direction="left" delay={100}>
            <div className="card-navy-solid rounded-2xl p-8 h-full">
              <div className="inline-block border border-[#10c98f] text-[#10c98f] text-xs font-semibold px-4 py-1.5 rounded-full mb-3 tracking-widest">
                SKILLS
              </div>
              <p className="text-blue-200 text-sm mb-8">Core soft skills I bring to every role</p>
              <ul className="space-y-4">
                {SOFT_SKILLS.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-white">
                    <div className="w-2 h-2 bg-[#10c98f] rounded-full flex-shrink-0"></div>
                    <span className="text-base">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Animate>

          {/* Tools */}
          <Animate direction="right" delay={200}>
            <div className="card-light p-8 h-full">
              <div className="inline-block border border-[#1d3461] text-[#1d3461] text-xs font-semibold px-4 py-1.5 rounded-full mb-3 tracking-widest">
                TOOLS
              </div>
              <p className="text-[#94a3b8] text-sm mb-8">Apps & platforms I work with daily</p>
              <div className="grid grid-cols-3 gap-5">
                {TOOLS.map((tool) => (
                  <div key={tool.name} className="flex flex-col items-center gap-2">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center overflow-hidden border border-gray-100"
                      style={{ background: tool.bg }}
                    >
                      <img
                        src={tool.icon}
                        alt={tool.name}
                        className="w-9 h-9 object-contain"
                      />
                    </div>
                    <span className="text-[#4a5568] text-xs text-center font-medium">{tool.name}</span>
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
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl relative overflow-hidden animate-fade-up visible">
        {/* Header gradient */}
        <div className="h-32 w-full" style={{ background: project.gradient }}></div>
        <div className="p-7">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors"
          >
            <X size={18} />
          </button>

          <span
            className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{ color: project.tagColor, background: project.tagBg }}
          >
            {project.tag}
          </span>
          <h3 className="text-[#0f1b35] font-bold text-2xl mt-3 mb-3">{project.title}</h3>
          <p className="text-[#4a5568] text-sm leading-relaxed mb-6">{project.fullDesc}</p>

          <div className="space-y-3 border-t border-gray-100 pt-5">
            <div className="flex gap-3 text-sm">
              <span className="text-[#94a3b8] w-24 flex-shrink-0">Role</span>
              <span className="text-[#0f1b35] font-semibold">{project.role}</span>
            </div>
            <div className="flex gap-3 text-sm">
              <span className="text-[#94a3b8] w-24 flex-shrink-0">Duration</span>
              <span className="text-[#0f1b35] font-semibold">{project.duration}</span>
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
    : PROJECTS.filter((p) => CATEGORY_MAP[p.tag] === activeCategory);

  return (
    <section id="projects" className="py-20 section-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-start justify-between gap-6 mb-10">
          <Animate direction="left">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1b35]">
              Project<br />Gallery
            </h2>
          </Animate>
          <Animate direction="right" delay={100}>
            <div className="flex flex-wrap gap-2 mt-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                    activeCategory === cat
                      ? "bg-[#1d3461] text-white border-[#1d3461]"
                      : "border-gray-200 text-[#4a5568] hover:border-[#1d3461] hover:text-[#1d3461] bg-white"
                  }`}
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
                {/* Project photo / gradient */}
                <div
                  className="h-44 w-full flex items-center justify-center relative overflow-hidden"
                  style={{ background: project.gradient }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <div className="w-24 h-24 border-4 border-white rounded-full"></div>
                    <div className="absolute w-14 h-14 border-4 border-white rounded-full"></div>
                  </div>
                  <span className="relative z-10 text-white font-bold text-3xl opacity-30 select-none">
                    {project.id < 10 ? `0${project.id}` : project.id}
                  </span>
                </div>

                <div className="p-5">
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
                    style={{ color: project.tagColor, background: project.tagBg }}
                  >
                    {project.tag}
                  </span>
                  <h3 className="text-[#0f1b35] font-bold text-lg mt-2 mb-2 leading-snug group-hover:text-[#1d3461] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed line-clamp-2">{project.shortDesc}</p>
                </div>
              </div>
            </Animate>
          ))}
        </div>

        {/* Download Buttons */}
        <Animate direction="up" delay={200}>
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <a
              href="https://drive.google.com/file/d/1tB_5UGqNKyDh7Z40Y29LWgGQlaQB7dUV/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#1d3461] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#253f6e] transition-colors"
              data-testid="btn-project-administration"
            >
              <Download size={18} /> Project Administration
            </a>
            <a
              href="https://drive.google.com/file/d/1Kl5L5VWjYKZDjtRDpn8t1PiGCYpv5d7R/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-gray-300 text-[#1d3461] font-semibold px-6 py-3 rounded-full hover:border-[#1d3461] hover:bg-[#eef3ff] transition-colors"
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
    <section id="experience" className="py-20 section-surface">
      <div className="max-w-4xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f1b35] text-center mb-16">
            Internship & Volunteer<br />Experience
          </h2>
        </Animate>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#1d3461]/20 transform -translate-x-1/2"></div>
          <div className="space-y-10">
            {EXPERIENCES.map((exp, i) => (
              <Animate key={i} direction={exp.side === "left" ? "left" : "right"} delay={i * 80}>
                <div className={`relative flex ${exp.side === "left" ? "justify-start pr-[52%]" : "justify-end pl-[52%]"}`}>
                  <div className="absolute left-1/2 top-6 w-3 h-3 bg-[#1d3461] rounded-full border-2 border-[#f8faff] transform -translate-x-1/2 z-10 shadow-sm"></div>
                  <div className="card-light rounded-xl p-5 w-full">
                    <div className="text-[#1d3461] text-xs font-semibold mb-2">{exp.period}</div>
                    <h3 className="text-[#0f1b35] font-bold text-lg leading-snug">{exp.title}</h3>
                    <p className="text-[#94a3b8] text-sm mt-1 mb-3">{exp.company}</p>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      exp.type === "Internship"
                        ? "bg-[#eef3ff] text-[#1d3461] border border-[#1d3461]/20"
                        : "bg-[#ecfeff] text-[#0e7490] border border-[#0e7490]/20"
                    }`}>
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
          <p className="text-center text-[#94a3b8] text-xs tracking-[0.3em] uppercase mb-6">
            MENTOR RECOMMENDATION
          </p>
        </Animate>
        <Animate direction="up" delay={100}>
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 rounded-full border-2 border-[#1d3461]/20 bg-[#eef3ff] flex items-center justify-center">
              <svg width="28" height="24" viewBox="0 0 28 24" fill="none">
                <path d="M6 0C2.686 0 0 2.686 0 6v6c0 3.314 2.686 6 6 6h2l-2 6h4l2-6h2V6c0-3.314-2.686-6-6-6zm16 0c-3.314 0-6 2.686-6 6v6c0 3.314 2.686 6 6 6h2l-2 6h4l2-6h2V6c0-3.314-2.686-6-6-6z" fill="#1d3461"/>
              </svg>
            </div>
          </div>
        </Animate>

        <div className="relative flex items-center gap-4 min-h-[220px]">
          <button
            onClick={prev}
            className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:border-[#1d3461] hover:text-[#1d3461] transition-colors text-[#94a3b8] shadow-sm"
            data-testid="btn-testimonial-prev"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex-1 text-center">
            <Animate direction="up" delay={50}>
              <p className="text-[#4a5568] text-lg md:text-xl leading-relaxed font-medium mb-8">
                "{t.text}"
              </p>
            </Animate>
            <Animate direction="up" delay={150}>
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#1d3461]/20 shadow-md">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div>
                  <p className="font-bold text-[#0f1b35] text-base">{t.name}</p>
                  <p className="text-[#1d3461] text-sm font-medium">{t.role}</p>
                </div>
              </div>
            </Animate>
          </div>

          <button
            onClick={next}
            className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:border-[#1d3461] hover:text-[#1d3461] transition-colors text-[#94a3b8] shadow-sm"
            data-testid="btn-testimonial-next"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-[#1d3461]" : "w-2 bg-gray-200"
              }`}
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
  { icon: <Mail size={22} />, label: "Email Me", value: "risqi.smpnh@gmail.com", href: "mailto:risqi.smpnh@gmail.com" },
  { icon: <MapPin size={22} />, label: "Location", value: "Kendari, Indonesia", href: null },
  { icon: <Linkedin size={22} />, label: "LinkedIn", value: "Risqi Apriansah", href: "https://www.linkedin.com/in/risqi-apriansah" },
  { icon: <Phone size={22} />, label: "WhatsApp", value: "+62 812 4562 0754", href: "https://wa.me/6281245620754" },
];

function ContactSection() {
  return (
    <section id="contact" className="py-24" style={{ background: "#0f1b35" }}>
      <div className="max-w-4xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Let's Build Something <span style={{ color: "#10c98f" }}>Great</span>
          </h2>
        </Animate>
        <Animate direction="up" delay={100}>
          <p className="text-gray-400 text-center mb-12">
            For collaboration or inquiries, please contact and connect me through
          </p>
        </Animate>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CONTACTS.map((c, i) => {
            const inner = (
              <>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: "rgba(29,52,97,0.6)", color: "#10c98f", border: "1px solid rgba(16,201,143,0.2)" }}>
                  {c.icon}
                </div>
                <div>
                  <p className="text-gray-400 text-sm">{c.label}</p>
                  <p className="text-white font-semibold">{c.value}</p>
                </div>
              </>
            );
            const cls = "flex items-center gap-4 rounded-xl p-5 transition-colors group";
            const style = { background: "#162444", border: "1px solid rgba(255,255,255,0.07)" };

            return (
              <Animate key={c.label} direction={i % 2 === 0 ? "left" : "right"} delay={i * 100}>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={cls}
                    style={style}
                    data-testid={`contact-${c.label.toLowerCase().replace(/ /g, "-")}`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls} style={style} data-testid={`contact-${c.label.toLowerCase().replace(/ /g, "-")}`}>
                    {inner}
                  </div>
                )}
              </Animate>
            );
          })}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-20 pt-6 border-t border-white/5 text-center text-gray-500 text-sm">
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
