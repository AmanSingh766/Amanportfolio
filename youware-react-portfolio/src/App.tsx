import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    ExternalLink,
    FileText,
    Github,
    Linkedin,
    Mail,
    Menu,
    Phone,
    X,
} from "lucide-react";

const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certifications", label: "Certifications" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof navItems)[number]["id"];

const skillCategories = [
    {
        title: "Programming Languages",
        items: ["Java", "Python", "C++", "C", "JavaScript", "TypeScript"],
    },
    {
        title: "Frameworks & Libraries",
        items: [
            "Spring Boot",
            "Spring Cloud",
            "React.js",
            "Spring MVC",
            "Chrome Extensions",
            "RESTful APIs",
        ],
    },
    {
        title: "Databases",
        items: ["MySQL", "PostgreSQL", "Oracle", "MongoDB"],
    },
    {
        title: "Cloud & DevOps",
        items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Terraform", "Jenkins"],
    },
    {
        title: "Messaging & Security",
        items: ["Kafka", "OAuth2", "Keycloak", "JWT"],
    },
    {
        title: "Collaboration",
        items: ["Git", "GitHub", "GitLab", "Puter.js"],
    },
];

const projects = [
    {
        title: "AI-Powered Microservices Platform",
        description:
            "Cloud-native suite with Spring Boot microservices, distributed messaging, API gateway, and AI-powered insights integrated into secure workflows.",
        technologies: ["Spring Boot", "Spring Cloud", "Kafka", "OAuth2", "React"],
        link: "https://github.com/AmanSingh766",
    },
    {
        title: "AI Resume Analyzer",
        description:
            "Responsive application matching talent to roles with React, Puter.js, and Junie AI driven evaluation for recruiters and candidates.",
        technologies: ["React", "Junie AI", "Node.js", "REST APIs"],
        link: "https://github.com/AmanSingh766",
    },
    {
        title: "VaultX Cloud Secure Storage",
        description:
            "Secure storage service with encrypted uploads, role-based access, and audited activity powered by Flask, PostgreSQL, and AWS S3.",
        technologies: ["Flask", "PostgreSQL", "AWS S3", "Docker", "OAuth2"],
        link: "https://github.com/AmanSingh766",
    },
    {
        title: "Smart Email Assistant",
        description:
            "Productivity extension composing intelligent replies using Gemini API, Spring AI, and Gmail integrations for secure enterprise email.",
        technologies: ["Spring Boot", "Google Gemini", "Chrome API", "React"],
        link: "https://github.com/AmanSingh766",
    },
];

const certifications = [
    "Infosys Springboard – Java Programming",
    "Infosys Springboard – Data Structures & Algorithms in Java",
    "Microsoft Edunet – Python & Artificial Intelligence",
    "Oracle Database Foundations",
    "Oracle Cloud Infrastructure 2025 Foundations Associate",
    "Oracle Cloud Infrastructure – Generative AI",
    "AWS Cloud Essentials",
    "AWS Solutions Architecture",
];

const contactLinks: Array<{
    label: string;
    value: string;
    href: string;
    icon: JSX.Element;
}> = [
    {
        label: "Email",
        value: "amansinghhofficial@gmail.com",
        href: "mailto:amansinghhofficial@gmail.com",
        icon: <Mail className="h-5 w-5" />,
    },
    {
        label: "Phone",
        value: "+91 77410 65784",
        href: "tel:+917741065784",
        icon: <Phone className="h-5 w-5" />,
    },
    {
        label: "GitHub",
        value: "github.com/AmanSingh766",
        href: "https://github.com/AmanSingh766",
        icon: <Github className="h-5 w-5" />,
    },
    {
        label: "LinkedIn",
        value: "linkedin.com/in/aman-singh2025",
        href: "https://www.linkedin.com/in/aman-singh2025/",
        icon: <Linkedin className="h-5 w-5" />,
    },
    {
        label: "Resume",
        value: "Download Aman Singh Resume",
        href: "/AMAN_SINGH___RESUME.pdf",
        icon: <FileText className="h-5 w-5" />,
    },
];

const sectionVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
};

function App() {
    const [activeSection, setActiveSection] = useState<SectionId>("home");
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id as SectionId);
                    }
                });
            },
            {
                rootMargin: "-45% 0px -45% 0px",
                threshold: 0.2,
            }
        );

        const elements = Object.values(sectionRefs.current).filter(
            (el): el is HTMLElement => Boolean(el)
        );

        elements.forEach((element) => observer.observe(element));

        return () => {
            observer.disconnect();
        };
    }, []);

    const handleNavClick = (id: SectionId) => {
        const element = sectionRefs.current[id];

        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
            setActiveSection(id);
        }

        setMobileNavOpen(false);
    };

    const registerSection = (id: SectionId) => (node: HTMLElement | null) => {
        sectionRefs.current[id] = node;
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
            <div className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute inset-x-0 top-0 h-[520px] bg-gradient-to-br from-slate-900 via-indigo-900/70 to-slate-950 opacity-90" />
                <div className="absolute -top-32 left-1/2 h-96 w-[30rem] -translate-x-1/2 rounded-full bg-indigo-500/30 blur-3xl" />
                <div className="absolute bottom-[-10rem] left-[-10rem] h-80 w-80 rounded-full bg-fuchsia-500/20 blur-[140px]" />
                <div className="absolute bottom-[-8rem] right-[-6rem] h-72 w-72 rounded-full bg-blue-500/20 blur-[140px]" />
            </div>

            <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-500/70 text-lg font-semibold text-white shadow-lg shadow-indigo-500/30">
                            AS
                        </div>
                        <div>
                            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                                Software Developer
                            </p>
                            <p className="text-lg font-semibold text-white">Aman Singh</p>
                        </div>
                    </div>

                    <nav className="hidden items-center gap-1 lg:flex">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
                                    activeSection === item.id
                                        ? "text-white"
                                        : "text-slate-400 hover:text-white"
                                }`}
                            >
                                {item.label}
                                {activeSection === item.id && (
                                    <span className="absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-indigo-400" />
                                )}
                            </button>
                        ))}
                    </nav>

                    <button
                        className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-slate-200 hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 lg:hidden"
                        onClick={() => setMobileNavOpen((prev) => !prev)}
                        aria-label="Toggle navigation"
                    >
                        {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>

                {mobileNavOpen && (
                    <div className="border-t border-white/5 bg-slate-950/95 px-6 pb-6 lg:hidden">
                        <nav className="flex flex-col gap-2 pt-4">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleNavClick(item.id)}
                                    className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                                        activeSection === item.id
                                            ? "bg-white/10 text-white"
                                            : "text-slate-300 hover:bg-white/5 hover:text-white"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                    </div>
                )}
            </header>

            <main className="relative z-10">
                <motion.section
                    id="home"
                    ref={registerSection("home")}
                    variants={sectionVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-20 pt-28 lg:flex-row lg:items-center"
                >
                    <div className="flex-1 space-y-8">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-indigo-200">
                            Building Secure, Intelligent Systems
                        </div>
                        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Aman Singh — Crafting resilient cloud-native experiences with AI-driven insights.
                        </h1>
                        <p className="max-w-2xl text-lg leading-relaxed text-slate-300">
                            Aspiring software developer blending Java, Spring, and modern frontend craft to deliver scalable platforms.
                            Focused on practical innovation, secure architecture, and thoughtful user journeys across the stack.
                        </p>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                            <button
                                onClick={() => handleNavClick("projects")}
                                className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-indigo-400"
                            >
                                Explore Projects
                            </button>
                            <a
                                href="/AMAN_SINGH___RESUME.pdf"
                                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FileText className="h-4 w-4" /> Download Résumé
                            </a>
                        </div>
                    </div>
                    <motion.div
                        className="flex-1"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    >
                        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_0_50px_-20px_rgba(99,102,241,0.5)]">
                            <div className="absolute -right-24 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
                            <div className="relative space-y-4">
                                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Snapshot</p>
                                <p className="text-lg font-medium text-white">
                                    Building AI-augmented ecosystems with resilient microservices, secure APIs, and intuitive frontends that move ideas from concept to production-ready experiences.
                                </p>
                                <div className="grid grid-cols-2 gap-4 text-sm text-slate-300 sm:grid-cols-3">
                                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                                        <p className="text-xs uppercase tracking-[0.3em] text-indigo-200">Focus</p>
                                        <p className="mt-2 font-medium text-white">Cloud-native & AI</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                                        <p className="text-xs uppercase tracking-[0.3em] text-indigo-200">Strengths</p>
                                        <p className="mt-2 font-medium text-white">Java · Spring · React</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                                        <p className="text-xs uppercase tracking-[0.3em] text-indigo-200">Mindset</p>
                                        <p className="mt-2 font-medium text-white">Reliable & Curious</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.section>

                <motion.section
                    id="about"
                    ref={registerSection("about")}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="scroll-mt-32 border-t border-white/5 bg-white/5"
                >
                    <div className="mx-auto max-w-5xl px-6 py-20">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-semibold text-white sm:text-4xl">About Me</h2>
                            <p className="text-lg leading-relaxed text-slate-300">
                                I thrive on transforming complex requirements into elegant, secure, and scalable solutions. With a strong
                                foundation in Java, Spring ecosystems, and modern frontend tooling, I love engineering products that combine
                                practical problem-solving with delightful experiences. I seek collaborations where curiosity, experimentation,
                                and thoughtful execution are celebrated.
                            </p>
                            <p className="text-lg leading-relaxed text-slate-300">
                                Whether orchestrating microservices, weaving AI capabilities into user flows, or refining performance at the
                                edge, I value craftsmanship, teamwork, and systems that empower people to do their best work.
                            </p>
                        </div>
                    </div>
                </motion.section>

                <motion.section
                    id="skills"
                    ref={registerSection("skills")}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                    className="scroll-mt-32"
                >
                    <div className="mx-auto max-w-6xl px-6 py-24">
                        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <h2 className="text-3xl font-semibold text-white sm:text-4xl">Skills & Tooling</h2>
                                <p className="mt-3 max-w-2xl text-base text-slate-300">
                                    A balanced toolkit across backend architecture, frontend craft, DevOps, and security ensures shipping
                                    complete experiences without sacrificing resilience.
                                </p>
                            </div>
                            <span className="inline-flex items-center rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-indigo-200">
                Continuously evolving
              </span>
                        </div>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {skillCategories.map((category) => (
                                <motion.div
                                    key={category.title}
                                    className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_60px_-40px_rgba(99,102,241,0.45)] transition-transform duration-500 hover:-translate-y-1"
                                    whileHover={{ translateY: -6 }}
                                >
                                    <p className="text-sm uppercase tracking-[0.4em] text-indigo-200">
                                        {category.title}
                                    </p>
                                    <ul className="mt-4 flex flex-wrap gap-2 text-sm text-slate-200">
                                        {category.items.map((item) => (
                                            <li
                                                key={item}
                                                className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                <motion.section
                    id="projects"
                    ref={registerSection("projects")}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.85, ease: "easeOut" }}
                    className="scroll-mt-32 border-t border-white/5 bg-white/5"
                >
                    <div className="mx-auto max-w-6xl px-6 py-24">
                        <div className="mb-12 space-y-4">
                            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Highlighted Projects</h2>
                            <p className="max-w-3xl text-base text-slate-300">
                                From AI-driven platforms to secure infrastructure, these projects showcase end-to-end delivery, structured
                                experimentation, and an obsession with creating valuable developer and user experiences.
                            </p>
                        </div>
                        <div className="grid gap-8 lg:grid-cols-2">
                            {projects.map((project) => (
                                <motion.article
                                    key={project.title}
                                    className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_80px_-40px_rgba(79,70,229,0.4)] transition-transform duration-500 hover:-translate-y-1"
                                    whileHover={{ translateY: -8 }}
                                >
                                    <div className="space-y-4">
                                        <p className="text-xs uppercase tracking-[0.4em] text-indigo-200">Featured Build</p>
                                        <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                                        <p className="text-base leading-relaxed text-slate-300">{project.description}</p>
                                    </div>
                                    <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-200">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
                                            >
                        {tech}
                      </span>
                                        ))}
                                    </div>
                                    <div className="mt-8">
                                        <a
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 transition-colors hover:text-indigo-100"
                                            href={project.link}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            View project insights
                                            <ExternalLink className="h-4 w-4" />
                                        </a>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </motion.section>

                <motion.section
                    id="certifications"
                    ref={registerSection("certifications")}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="scroll-mt-32"
                >
                    <div className="mx-auto max-w-5xl px-6 py-24">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Certifications</h2>
                            <p className="max-w-3xl text-base text-slate-300">
                                Continuous learning keeps my skills sharp and adaptable across cloud, data, and AI landscapes.
                            </p>
                        </div>
                        <div className="mt-12 grid gap-4 sm:grid-cols-2">
                            {certifications.map((item) => (
                                <motion.div
                                    key={item}
                                    className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200 shadow-[0_30px_60px_-45px_rgba(79,70,229,0.6)]"
                                    whileHover={{ scale: 1.01 }}
                                >
                                    {item}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                <motion.section
                    id="education"
                    ref={registerSection("education")}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.85, ease: "easeOut" }}
                    className="scroll-mt-32 border-t border-white/5 bg-white/5"
                >
                    <div className="mx-auto max-w-4xl px-6 py-24">
                        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Education</h2>
                        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_40px_90px_-50px_rgba(79,70,229,0.5)]">
                            <p className="text-xs uppercase tracking-[0.4em] text-indigo-200">2022 – 2026</p>
                            <p className="mt-4 text-2xl font-semibold text-white">
                                Bachelor of Technology, Computer Science (Cloud Technology & Information Security)
                            </p>
                            <p className="mt-2 text-base text-slate-300">ITM Vocational University, Vadodara</p>
                            <p className="mt-4 text-sm uppercase tracking-[0.35em] text-slate-400">CGPA 9.89/10</p>
                            <p className="mt-6 text-base leading-relaxed text-slate-300">
                                Coursework spanning distributed systems, cloud-native architecture, cryptography, and intelligent automation —
                                blending theory with real-world projects that prioritize reliability, observability, and user impact.
                            </p>
                        </div>
                    </div>
                </motion.section>

                <motion.section
                    id="contact"
                    ref={registerSection("contact")}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.85, ease: "easeOut" }}
                    className="scroll-mt-32"
                >
                    <div className="mx-auto max-w-4xl px-6 py-24">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Let's Build Together</h2>
                            <p className="text-base text-slate-300">
                                Open to internships, collaborative product work, and challenging engineering problems. Drop a line and
                                let's discuss what we can create.
                            </p>
                        </div>
                        <div className="mt-10 grid gap-4">
                            {contactLinks.map((contact) => (
                                <a
                                    key={contact.label}
                                    href={contact.href}
                                    target={contact.href.startsWith("mailto") || contact.href.startsWith("tel") ? undefined : "_blank"}
                                    rel={contact.href.startsWith("mailto") || contact.href.startsWith("tel") ? undefined : "noreferrer"}
                                    className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-indigo-200">
                      {contact.icon}
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.4em] text-indigo-200">
                        {contact.label}
                      </span>
                      <span className="mt-1 block text-base font-medium text-white">
                        {contact.value}
                      </span>
                    </span>
                  </span>
                                    <ExternalLink className="h-4 w-4 text-slate-400" />
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.section>
            </main>

            <footer className="relative z-10 border-t border-white/5 bg-slate-950/80">
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; {new Date().getFullYear()} Aman Singh. Crafted with curiosity and care.</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.35em] text-slate-500">
                        <span>Vadodara, India</span>
                        <span>Open to Opportunities</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
/* Your provided App.tsx content */