import { useState, useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { Menu, X, Download, ArrowRight, MapPin, Mail, Linkedin, Phone, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

// ─── Data ──────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

const PROJECTS = [
  {
    id: 1,
    tag: "SOSIAL MEDIA DESIGN",
    tagColor: "#10c98f",
    title: "Urology Expert Social Media Campaign",
    shortDesc: "Designing engaging social media content to promote urological...",
    fullDesc: "Designing engaging social media content to promote urological health awareness and expert services. This project involved creating visually compelling graphics, infographics, and carousel posts tailored to the medical community and general public, ensuring alignment with the brand identity of the urology practice.",
    role: "Graphic Designer & Content Creator",
    duration: "3 months",
    image: null,
    category: "Sosial Media Design",
  },
  {
    id: 2,
    tag: "SOSIAL MEDIA DESIGN",
    tagColor: "#10c98f",
    title: "Gaiavera Product Marketing Campaign",
    shortDesc: "A visual branding and marketing campaign for Gaiavera Aloe Ver...",
    fullDesc: "A visual branding and marketing campaign for Gaiavera Aloe Vera products. This project focused on creating cohesive social media content, product photography enhancements, and promotional materials that highlighted the natural benefits of the Aloe Vera product line, resulting in improved brand recognition and engagement.",
    role: "Content Designer & Brand Strategist",
    duration: "2 months",
    image: null,
    category: "Sosial Media Design",
  },
  {
    id: 3,
    tag: "COLLEGE PROJECT",
    tagColor: "#7c6bff",
    title: "Sunflower Nails Booking Platform",
    shortDesc: "A user-friendly website prototype that helps customers browse n...",
    fullDesc: "A user-friendly website prototype that helps customers browse nail art designs, book appointments, and view pricing at Sunflower Nails salon. This college project involved UI/UX design using Figma, focusing on intuitive navigation, aesthetically pleasing design, and a seamless booking experience for nail salon clients.",
    role: "UI/UX Designer",
    duration: "1 semester",
    image: null,
    category: "College Project",
  },
  {
    id: 4,
    tag: "OTHER",
    tagColor: "#f59e0b",
    title: "Published Short Story Collection",
    shortDesc: "Three short stories selected and published in anthology books b...",
    fullDesc: "Three short stories selected and published in anthology books by various publishers. These stories showcase creative writing skills across different genres — romance, drama, and social commentary. The works were submitted through open submission calls and accepted for publication, demonstrating consistent quality in storytelling.",
    role: "Author & Writer",
    duration: "Ongoing",
    image: null,
    category: "Other",
  },
  {
    id: 5,
    tag: "COLLEGE PROJECT",
    tagColor: "#7c6bff",
    title: "KKN Anaiwoi Creative Documentation",
    shortDesc: "Managing publication, documentation, and creative...",
    fullDesc: "Managing publication, documentation, and creative content production during KKN (Kuliah Kerja Nyata) community service program in Anaiwoi village. This project included creating social media reports, designing promotional materials, documenting community activities, and producing visual content to share the program's impact.",
    role: "Publication & Documentation Coordinator",
    duration: "45 days",
    image: null,
    category: "College Project",
  },
  {
    id: 6,
    tag: "SOSIAL MEDIA DESIGN",
    tagColor: "#10c98f",
    title: "Pojok Mejakursi Educational Content Design",
    shortDesc: "Creating engaging visual content to support final-year students i...",
    fullDesc: "Creating engaging visual content to support final-year students in their academic journey. This project involved designing educational infographics, motivational posts, thesis-guidance materials, and interactive social media content for Pojok Mejakursi, an educational community focused on helping students succeed in their final projects.",
    role: "Content Designer & Social Media Specialist",
    duration: "4 months",
    image: null,
    category: "Sosial Media Design",
  },
  {
    id: 7,
    tag: "ADMINISTRATION",
    tagColor: "#06b6d4",
    title: "Digital Office Administration Project",
    shortDesc: "Dummy project containing correspondence and record...",
    fullDesc: "A comprehensive dummy project containing professional correspondence, record management, document archiving, and administrative workflow documentation. This project demonstrates proficiency in Microsoft Office tools, proper filing systems, letter writing, meeting minutes, and digital document management practices used in modern office environments.",
    role: "Administrative Staff",
    duration: "3 months",
    link: "https://drive.google.com/file/d/1tB_5UGqNKyDh7Z40Y29LWgGQlaQB7dUV/view?usp=drivesdk",
    category: "Administration",
  },
  {
    id: 8,
    tag: "ARTICLES",
    tagColor: "#f97316",
    title: "Traditional Games & Parenting Initiative",
    shortDesc: "Creating educational website article that encourages family...",
    fullDesc: "Creating educational website articles that encourage families to rediscover and play traditional Indonesian games together. These research-based articles were published on tgrcampaign.com, covering the cultural significance, health benefits, and parenting advantages of traditional games. A total of 7 research articles were completed during the volunteer period.",
    role: "Content Writer & Researcher",
    duration: "1 year (Des 2024 – Nov 2025)",
    link: "https://drive.google.com/file/d/1Kl5L5VWjYKZDjtRDpn8t1PiGCYpv5d7R/view?usp=drivesdk",
    category: "Articles",
  },
];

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
    initials: "TA",
    color: "#10c98f",
  },
  {
    name: "Aisyaaliy Prianto",
    role: "Ex-Manager Divija Creative And Design Division",
    text: "Risqi is proactive, he's often proposing fresh ideas and innovative improvements that substantially enrich our deliverables. He's also demonstrated openness to feedback, utilizing it as an opportunity to continuously grow and refine his work. In addition, his commitment to timelines and profesionalism ensures all tasks are completed to a high standard of quality.",
    initials: "AP",
    color: "#7c6bff",
  },
  {
    name: "Jessica Veronica Silalahi",
    role: "Ex-Project Manager at IHM Indonesia",
    text: "Throughout his internship, Risqi consistently demonstrated strong creativity, a high sense of responsibility, and impressive design skills for an intern. He effectively translated concepts into engaging visuals that aligned well with the company's brand identity. His designs were not only aesthetically pleasing but also impactful in delivering messages across various digital promotional needs.",
    initials: "JV",
    color: "#f59e0b",
  },
  {
    name: "Traditional Games Returns",
    role: "Social Culture Community",
    text: "Risqi adalah pribadi yang tepat waktu, kreatif dan mampu mengemban tanggungjawab menulis. Selama kurang lebih 1 tahun bergabung menjadi penulis www.tgrcampaign.com, Risqi telah menyelesaikan 7 artikel riset tentang permainan tradisional.",
    initials: "TG",
    color: "#06b6d4",
  },
];

const CATEGORIES = ["All", "Sosial Media Design", "Articles", "College Project", "Administration", "Other"];

// ─── Animate Wrapper ────────────────────────────────────────────────────────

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

// ─── Navbar ─────────────────────────────────────────────────────────────────

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "navbar-glass shadow-lg" : "bg-transparent"}`}
      data-testid="navbar"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("home")}>
          <div className="w-10 h-10 bg-teal rounded-lg flex items-center justify-center text-[#0a1628] font-bold text-sm select-none">
            RA
          </div>
          <span className="font-bold text-white text-lg leading-tight">
            Risqi<br />Apriansah
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-gray-300 hover:text-teal transition-colors text-sm font-medium"
              data-testid={`nav-${link.toLowerCase()}`}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="bg-teal text-[#0a1628] font-semibold px-5 py-2 rounded-full hover:opacity-90 transition-opacity text-sm"
            data-testid="nav-lets-talk"
          >
            Let's Talk
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden navbar-glass border-t border-white/5 px-6 pb-6 pt-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-gray-300 hover:text-teal text-left text-sm font-medium transition-colors"
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="bg-teal text-[#0a1628] font-semibold px-5 py-2 rounded-full text-sm w-fit mt-2"
          >
            Let's Talk
          </button>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-gradient min-h-screen flex items-center section-dark">
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16">
        <Animate direction="up" delay={0}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-teal"></div>
            <span className="text-gray-400 text-xs uppercase tracking-widest font-medium">Portfolio</span>
          </div>
        </Animate>

        <Animate direction="up" delay={100}>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-2">
            Risqi Apriansah.
          </h1>
        </Animate>

        <Animate direction="up" delay={200}>
          <h2 className="text-5xl md:text-7xl font-bold text-teal leading-tight mb-6">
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
              onClick={scrollToProjects}
              className="flex items-center gap-2 bg-teal text-[#0a1628] font-semibold px-7 py-3 rounded-full hover:opacity-90 transition-opacity"
              data-testid="btn-view-work"
            >
              View My Work <ArrowRight size={18} />
            </button>
            <a
              href="https://drive.google.com/file/d/1nOPf6d4D4UA3dNu2kPMMyiZtyQeeEE6z/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-gray-600 text-white font-semibold px-7 py-3 rounded-full hover:border-teal hover:text-teal transition-colors"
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

// ─── About ───────────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white text-[#0a1628]">
      <div className="max-w-6xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight">
            Driven by <span className="text-teal">Strategy</span>,<br />
            Focused on <span className="text-teal">Growth</span>.
          </h2>
        </Animate>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Profile Card */}
          <Animate direction="left" delay={100}>
            <div className="bg-[#0d1f3c] rounded-2xl p-8 flex flex-col items-center text-center text-white">
              <div className="w-28 h-28 rounded-xl overflow-hidden mb-5 border-2 border-teal/30">
                <img
                  src="/profile.jpg"
                  alt="Risqi Apriansah"
                  className="w-full h-full object-cover object-top"
                  data-testid="img-profile"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Risqi Apriansah</h3>
              <p className="text-teal text-xs font-mono mb-4">
                Marketing, Customer Service, And Administration Enthusiast
              </p>
              <div className="flex items-center gap-2 text-gray-400 text-sm border border-white/10 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-teal rounded-full"></div>
                Kendari, Indonesia
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-[#0d1f3c] rounded-xl p-5 text-white">
                <div className="text-3xl font-bold text-white mb-1">1+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
              <div className="bg-[#0d1f3c] rounded-xl p-5 text-white">
                <div className="text-3xl font-bold text-white mb-1">100+</div>
                <div className="text-gray-400 text-sm">Design Completed</div>
              </div>
              <div className="bg-[#0d1f3c] rounded-xl p-5 text-white col-span-2 md:col-span-1">
                <div className="text-3xl font-bold text-white mb-1">5+</div>
                <div className="text-gray-400 text-sm">Internship & Volunteer</div>
              </div>
            </div>
          </Animate>

          {/* Bio */}
          <Animate direction="right" delay={200}>
            <div className="space-y-5 text-[#1a2e4a] leading-relaxed">
              <p>
                I'm Risqi Apriansah, a Management graduate from Halu Oleo University (GPA 3.91) with interests in Customer Service, Marketing, and Administrative roles.
              </p>
              <p>
                Through internships, volunteer experiences, and continuous learning, I have developed strong teamwork, communication, and organizational skills. I am familiar with Canva, Figma, and Microsoft Office, and I am always enthusiastic about learning new things and taking on new challenges.
              </p>
              <p className="font-bold text-[#0a1628]">
                My goal is to contribute value while continuously growing both professionally and personally.
              </p>
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ──────────────────────────────────────────────────────────────────

const SOFT_SKILLS = ["Commitment", "Detail-Oriented", "Time Management", "Teamwork", "Fast Learner", "Customer Service"];

const TOOLS = [
  { name: "Canva", icon: "https://cdn.worldvectorlogo.com/logos/canva-1.svg" },
  { name: "Figma", icon: "https://cdn.worldvectorlogo.com/logos/figma-1.svg" },
  { name: "Spreadsheets", icon: "https://cdn.worldvectorlogo.com/logos/google-sheets-logo.svg" },
  { name: "Ms. Excel", icon: "https://cdn.worldvectorlogo.com/logos/excel-4.svg" },
  { name: "Ms. Word", icon: "https://cdn.worldvectorlogo.com/logos/microsoft-word-2019.svg" },
  { name: "Capcut", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/CapCut_Logo.svg/2048px-CapCut_Logo.svg.png" },
  { name: "Trello", icon: "https://cdn.worldvectorlogo.com/logos/trello.svg" },
  { name: "Notion", icon: "https://cdn.worldvectorlogo.com/logos/notion-logo-1.svg" },
  { name: "Medium", icon: "https://cdn.worldvectorlogo.com/logos/medium-1.svg" },
];

function SkillsSection() {
  return (
    <section id="skills" className="py-20 section-dark">
      <div className="max-w-6xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
            What I Use In My Work
          </h2>
        </Animate>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Soft Skills */}
          <Animate direction="left" delay={100}>
            <div className="bg-[#0d2a1e] border border-teal/20 rounded-2xl p-8">
              <div className="inline-block border border-teal text-teal text-xs font-semibold px-4 py-1.5 rounded-full mb-3 tracking-widest">
                SKILLS
              </div>
              <p className="text-gray-400 text-sm mb-8">Core soft skills I bring to every role</p>
              <ul className="space-y-4">
                {SOFT_SKILLS.map((skill, i) => (
                  <li key={skill} className="flex items-center gap-3 text-gray-200">
                    <div className="w-2 h-2 bg-teal rounded-full flex-shrink-0"></div>
                    <span className="text-base">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Animate>

          {/* Tools */}
          <Animate direction="right" delay={200}>
            <div className="bg-[#131e38] border border-white/10 rounded-2xl p-8">
              <div className="inline-block border border-blue-400 text-blue-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-3 tracking-widest">
                TOOLS
              </div>
              <p className="text-gray-400 text-sm mb-8">Apps & platforms I work with daily</p>
              <div className="grid grid-cols-3 gap-5">
                {TOOLS.map((tool) => (
                  <div key={tool.name} className="flex flex-col items-center gap-2">
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center overflow-hidden">
                      <img src={tool.icon} alt={tool.name} className="w-8 h-8 object-contain" />
                    </div>
                    <span className="text-gray-300 text-xs text-center">{tool.name}</span>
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

// ─── Projects ─────────────────────────────────────────────────────────────────

function ProjectCard({ project, onClick }: { project: typeof PROJECTS[0]; onClick: () => void }) {
  return (
    <div
      className="bg-[#0d1f3c] border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:border-teal/40 hover:-translate-y-1 transition-all duration-300"
      onClick={onClick}
      data-testid={`card-project-${project.id}`}
    >
      {/* Image placeholder with gradient */}
      <div
        className="h-40 relative flex items-end p-4"
        style={{ background: `linear-gradient(160deg, ${project.tagColor}18 0%, #0a1628 100%)` }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="w-20 h-20 border-2 border-current rounded-full"></div>
        </div>
      </div>
      <div className="p-4">
        <span className="text-xs font-bold tracking-wider" style={{ color: project.tagColor }}>
          {project.tag}
        </span>
        <h3 className="text-white font-bold text-lg mt-1 mb-2 leading-snug">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{project.shortDesc}</p>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: typeof PROJECTS[0]; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-[#0d1f3c] border border-white/10 rounded-2xl w-full max-w-lg p-8 relative animate-fade-up visible">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={22} />
        </button>

        <span
          className="text-xs font-bold tracking-widest uppercase"
          style={{ color: project.tagColor }}
        >
          {project.tag}
        </span>
        <h3 className="text-white font-bold text-2xl mt-2 mb-4">{project.title}</h3>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">{project.fullDesc}</p>

        <div className="space-y-3 border-t border-white/10 pt-5">
          <div className="flex gap-3 text-sm">
            <span className="text-gray-400 w-20 flex-shrink-0">Role</span>
            <span className="text-white font-medium">{project.role}</span>
          </div>
          <div className="flex gap-3 text-sm">
            <span className="text-gray-400 w-20 flex-shrink-0">Duration</span>
            <span className="text-white font-medium">{project.duration}</span>
          </div>
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-teal text-[#0a1628] font-semibold px-5 py-2.5 rounded-full text-sm hover:opacity-90 transition-opacity"
          >
            View Document <ExternalLink size={16} />
          </a>
        )}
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
    <section id="projects" className="py-20 bg-white text-[#0a1628]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-start justify-between gap-6 mb-10">
          <Animate direction="left">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0a1628]">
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
                      ? "bg-teal text-[#0a1628] border-teal"
                      : "border-gray-300 text-gray-600 hover:border-[#10c98f] hover:text-[#10c98f]"
                  }`}
                  data-testid={`filter-${cat.toLowerCase().replace(/ /g, "-")}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Animate>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
          {filtered.map((project, i) => (
            <Animate key={project.id} direction={i % 2 === 0 ? "left" : "right"} delay={i * 80}>
              <ProjectCard project={project} onClick={() => setSelectedProject(project)} />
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
              className="flex items-center gap-2 bg-teal text-[#0a1628] font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
              data-testid="btn-project-administration"
            >
              <Download size={18} /> Project Administration
            </a>
            <a
              href="https://drive.google.com/file/d/1Kl5L5VWjYKZDjtRDpn8t1PiGCYpv5d7R/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-gray-400 text-gray-700 font-semibold px-6 py-3 rounded-full hover:border-teal hover:text-teal transition-colors"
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

// ─── Experience ──────────────────────────────────────────────────────────────

function ExperienceSection() {
  return (
    <section id="experience" className="py-20 section-dark">
      <div className="max-w-4xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Internship & Volunteer<br />Experience
          </h2>
        </Animate>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-teal/30 transform -translate-x-1/2"></div>

          <div className="space-y-10">
            {EXPERIENCES.map((exp, i) => (
              <Animate key={i} direction={exp.side === "left" ? "left" : "right"} delay={i * 80}>
                <div className={`relative flex ${exp.side === "left" ? "justify-start pr-[52%]" : "justify-end pl-[52%]"}`}>
                  {/* Dot */}
                  <div className="absolute left-1/2 top-6 w-3 h-3 bg-teal rounded-full border-2 border-[#0a1628] transform -translate-x-1/2 z-10"></div>

                  <div className="bg-[#0d1f3c] border border-white/10 rounded-xl p-5 w-full">
                    <div className="text-teal text-xs font-semibold mb-2">{exp.period}</div>
                    <h3 className="text-white font-bold text-lg leading-snug">{exp.title}</h3>
                    <p className="text-gray-400 text-sm mt-1 mb-3">{exp.company}</p>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      exp.type === "Internship"
                        ? "bg-teal/20 text-teal border border-teal/30"
                        : "bg-blue-400/20 text-blue-400 border border-blue-400/30"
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

// ─── Mentor Recommendations ──────────────────────────────────────────────────

function TestimonialSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  const t = TESTIMONIALS[current];

  return (
    <section className="py-24 bg-white text-[#0a1628]">
      <div className="max-w-4xl mx-auto px-6">
        <Animate direction="up">
          <p className="text-center text-gray-400 text-xs tracking-[0.3em] uppercase mb-6">
            MENTOR RECOMMENDATION
          </p>
        </Animate>

        <Animate direction="up" delay={100}>
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 rounded-full border-2 border-teal/40 flex items-center justify-center">
              <svg width="28" height="24" viewBox="0 0 28 24" fill="none">
                <path d="M6 0C2.686 0 0 2.686 0 6v6c0 3.314 2.686 6 6 6h2l-2 6h4l2-6h2V6c0-3.314-2.686-6-6-6zm16 0c-3.314 0-6 2.686-6 6v6c0 3.314 2.686 6 6 6h2l-2 6h4l2-6h2V6c0-3.314-2.686-6-6-6z" fill="#10c98f"/>
              </svg>
            </div>
          </div>
        </Animate>

        <div className="relative flex items-center gap-4 min-h-[200px]">
          <button
            onClick={prev}
            className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-teal hover:text-teal transition-colors text-gray-400"
            data-testid="btn-testimonial-prev"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex-1 text-center">
            <Animate direction="up" delay={50}>
              <p className="text-[#1a2e4a] text-lg md:text-xl leading-relaxed font-medium mb-8">
                "{t.text}"
              </p>
            </Animate>

            <Animate direction="up" delay={150}>
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-[#0a1628] text-base">{t.name}</p>
                  <p className="text-teal text-sm">{t.role}</p>
                </div>
              </div>
            </Animate>
          </div>

          <button
            onClick={next}
            className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-teal hover:text-teal transition-colors text-gray-400"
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
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-teal" : "w-2 bg-gray-300"
              }`}
              data-testid={`dot-testimonial-${i}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────

const CONTACTS = [
  {
    icon: <Mail size={22} />,
    label: "Email Me",
    value: "risqi.smpnh@gmail.com",
    href: "mailto:risqi.smpnh@gmail.com",
  },
  {
    icon: <MapPin size={22} />,
    label: "Location",
    value: "Kendari, Indonesia",
    href: null,
  },
  {
    icon: <Linkedin size={22} />,
    label: "LinkedIn",
    value: "Risqi Apriansah",
    href: "https://www.linkedin.com/in/risqi-apriansah",
  },
  {
    icon: <Phone size={22} />,
    label: "WhatsApp",
    value: "+62 812 4562 0754",
    href: "https://wa.me/6281245620754",
  },
];

function ContactSection() {
  return (
    <section id="contact" className="py-24 section-dark">
      <div className="max-w-4xl mx-auto px-6">
        <Animate direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Let's Build Something <span className="text-teal">Great</span>
          </h2>
        </Animate>
        <Animate direction="up" delay={100}>
          <p className="text-gray-400 text-center mb-12">
            For collaboration or inquiries, please contact and connect me through
          </p>
        </Animate>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CONTACTS.map((c, i) => (
            <Animate key={c.label} direction={i % 2 === 0 ? "left" : "right"} delay={i * 100}>
              {c.href ? (
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-[#0d1f3c] border border-white/10 rounded-xl p-5 hover:border-teal/40 transition-colors group"
                  data-testid={`contact-${c.label.toLowerCase().replace(/ /g, "-")}`}
                >
                  <div className="w-12 h-12 bg-teal/10 border border-teal/20 rounded-lg flex items-center justify-center text-teal group-hover:bg-teal/20 transition-colors">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{c.label}</p>
                    <p className="text-white font-semibold">{c.value}</p>
                  </div>
                </a>
              ) : (
                <div
                  className="flex items-center gap-4 bg-[#0d1f3c] border border-white/10 rounded-xl p-5"
                  data-testid={`contact-${c.label.toLowerCase().replace(/ /g, "-")}`}
                >
                  <div className="w-12 h-12 bg-teal/10 border border-teal/20 rounded-lg flex items-center justify-center text-teal">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{c.label}</p>
                    <p className="text-white font-semibold">{c.value}</p>
                  </div>
                </div>
              )}
            </Animate>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-6 mt-20 pt-6 border-t border-white/5 text-center text-gray-500 text-sm">
        © 2025 Risqi Apriansah. All rights reserved.
      </div>
    </section>
  );
}

// ─── Home Page ───────────────────────────────────────────────────────────────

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
