import {
  Activity,
  ArrowDown,
  ArrowDownRight,
  BriefcaseBusiness,
  Cat,
  Check,
  Code2,
  Fingerprint,
  GitMerge,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Badge } from "./components/reui/badge.jsx";

const experience = [
  {
    role: "Technical Advertiser Solution Analyst",
    company: "Accenture Malaysia",
    mark: "A",
    logo: "accenture",
    color: "lavender",
    label: "CURRENT ROLE",
    badgeVariant: "success-light",
    points: [
      "Advise advertisers on implementing Meta Pixel, Conversions API (CAPI), and other tracking solutions for reliable conversion measurement.",
      "Audit tracking implementations against requirements, including event setup, parameters, and Pixel and CAPI event deduplication.",
      "Investigate discrepancies between tracking signals and reported conversions, identify likely causes, and recommend next steps.",
      "Translate technical findings into clear guidance and coordinate implementation checks with relevant teams.",
      "Validate event behavior after implementation changes to help confirm tracking is working as expected.",
    ],
  },
  {
    role: "Information Security Digital Data Reviewer",
    company: "Accenture Malaysia",
    mark: "A",
    logo: "accenture",
    color: "lavender",
    label: "PREVIOUS ROLE",
    badgeVariant: "outline",
    points: [
      "Analyzed recurring spam patterns from malicious entities while ensuring policy adherence and security compliance.",
      "Conducted risk assessments of client infrastructure to identify and address cybersecurity vulnerabilities.",
      "Designed and deployed two automation tools to improve operational accuracy and workflow efficiency.",
      "Used data analytics to assess threat trends and support proactive decision-making.",
    ],
  },
  {
    role: "Technical IT Support",
    company: "Atos",
    mark: "at",
    logo: `${import.meta.env.BASE_URL}logos/atos.svg`,
    color: "mint",
    label: "IT SUPPORT",
    badgeVariant: "outline",
    points: [
      "Provided technical support and system troubleshooting to maintain IT performance and customer satisfaction.",
      "Diagnosed and resolved complex IT issues, minimizing downtime and supporting operational continuity.",
      "Worked with cross-functional teams to improve service desk procedures and response times.",
    ],
  },
  {
    role: "Technical IT Support Intern",
    company: "Getronics",
    mark: "G",
    logo: `${import.meta.env.BASE_URL}logos/getronics.png`,
    color: "peach",
    label: "IT SUPPORT",
    badgeVariant: "outline",
    points: [
      "Helped diagnose and troubleshoot IT infrastructure issues to keep day-to-day operations running smoothly.",
      "Managed ticketing workflows for structured issue tracking, prioritization, and resolution.",
      "Provided hands-on support while building a practical technical knowledge base.",
    ],
  },
];

const projects = [
  {
    icon: Fingerprint,
    tone: "project-lilac",
    label: "PERSONAL PROJECT",
    title: "Android APK analysis",
    description:
      "A self-initiated tool to inspect APK and XAPK files for potentially malicious use of Android permissions.",
    tools: ["Python", "JavaScript"],
    visual: "permission-check",
  },
  {
    icon: Sparkles,
    tone: "project-mint",
    label: "INTERNAL TOOL",
    title: "A more accurate workflow",
    description:
      "Designed and implemented a new system to replace the previous method, improving workflow task accuracy and efficiency by 20%.",
    tools: ["Apps Script", "JavaScript"],
    visual: "workflow",
  },
  {
    icon: Wrench,
    tone: "project-peach",
    label: "INTERNAL TOOL",
    title: "Issue response generator",
    description:
      "Built a generator to standardize issue handling, reduce average handling time, and help meet SLA requirements.",
    tools: ["Apps Script", "JavaScript"],
    visual: "generator",
  },
];

const approach = [
  {
    icon: Activity,
    title: "Audit the setup",
    description:
      "Review events, parameters, and deduplication against the measurement requirements.",
  },
  {
    icon: GitMerge,
    title: "Trace the signal",
    description:
      "Follow the event across browser, server, and platform paths to identify where reporting diverges.",
  },
  {
    icon: Check,
    title: "Validate the fix",
    description:
      "Recheck event behavior after changes and share clear next steps with the teams involved.",
  },
];

const skills = [
  {
    title: "Security & compliance",
    icon: ShieldCheck,
    badges: [
      ["GDPR / PDPA", "info-light"],
      ["Compliance", "success-light"],
      ["NIST Framework", "primary-light"],
    ],
  },
  {
    title: "IT operations",
    icon: BriefcaseBusiness,
    badges: [
      ["Intune", "success-light"],
      ["Microsoft Authenticator", "info-light"],
      ["Batch scripting", "warning-light"],
    ],
  },
  {
    title: "Code & automation",
    icon: Code2,
    badges: [
      ["HTML & CSS", "primary-light"],
      ["JavaScript", "warning-light"],
      ["Python", "success-light"],
      ["SQL", "info-light"],
      ["Apps Script", "primary-light"],
    ],
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          {eyebrow}
        </p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </div>
  );
}

function ProjectVisual({ type }) {
  if (type === "permission-check") {
    return (
      <div className="visual-permissions" aria-hidden="true">
        <span className="permission permission-ok">
          <ShieldCheck size={15} /> CAMERA
        </span>
        <span className="permission permission-alert">
          <span className="permission-dot" /> CONTACTS
        </span>
        <span className="permission permission-ok">
          <ShieldCheck size={15} /> STORAGE
        </span>
        <span className="permission permission-alert">
          <span className="permission-dot" /> SMS ACCESS
        </span>
      </div>
    );
  }

  return (
    <div className={`visual-flow visual-flow-${type}`} aria-hidden="true">
      <span className="flow-node">INPUT</span>
      <span className="flow-line" />
      <span className="flow-node flow-node-active">
        {type === "workflow" ? "CHECK" : "BUILD"}
      </span>
      <span className="flow-line" />
      <span className="flow-node">DONE!</span>
    </div>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="wordmark" href="#home" aria-label="Hakimi Ahmad, home">
            <span className="wordmark-icon">
              <Cat size={19} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span>Hakimi Ahmad</span>
          </a>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#approach">Approach</a>
            <a href="#toolkit">Toolkit</a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="hero-intro">
              <span className="wave" aria-hidden="true">
                +
              </span>
              <span>Hi, I’m Hakimi Ahmad, a martech tracking analyst</span>
            </div>
            <h1>
              Making marketing signals <span>make sense.</span>
            </h1>
            <p className="hero-description">
              I help make marketing data more trustworthy: advising on Pixel,
              CAPI, and other tracking implementations, auditing event flows,
              and untangling conversion-reporting mysteries.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href="#experience">
                A little about me <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="status-dot" />
              Better signals. Less guesswork.
            </div>
          </div>

          <a className="scroll-cue" href="#experience">
            <span className="scroll-cue-line" />
            Scroll to explore
          </a>
        </section>

        <section className="section-wrap section-block experience-section" id="experience">
          <SectionHeading
            eyebrow="The path so far"
            title="Experience that adds up."
            description="A little of this, a lot of learning, and always a reason to make the next thing better."
          />
          <div className="experience-list">
            {experience.map((item) => (
              <article
                className="experience-card"
                key={`${item.company}-${item.role}`}
              >
                <div
                  className={`company-mark mark-${item.color} ${
                    item.logo !== "accenture" ? "company-mark-image" : ""
                  }`}
                >
                  {item.logo === "accenture" ? (
                    <svg
                      className="accenture-logo-mark"
                      viewBox="0 0 48 48"
                      aria-label="Accenture"
                      role="img"
                    >
                      <path d="M12 6v11l14 7-14 7v11l25-13v-10L12 6z" />
                    </svg>
                  ) : item.logo ? (
                    <img
                      className="company-logo-image"
                      src={item.logo}
                      alt={`${item.company} logo`}
                    />
                  ) : (
                    item.mark
                  )}
                </div>
                <div className="experience-content">
                  <div className="experience-topline">
                    <div>
                      <p className="experience-company">{item.company}</p>
                      <h3>{item.role}</h3>
                    </div>
                    <Badge
                      variant={item.badgeVariant}
                      radius="full"
                    >
                      {item.label}
                    </Badge>
                  </div>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap section-block">
            <SectionHeading
              eyebrow="A few things I’ve made"
              title="Small tools, real impact."
              description="From a curious side project to tools that make the workday flow a little better."
            />
            <div className="project-grid">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <article className="project-card" key={project.title}>
                    <div className={`project-visual ${project.tone}`}>
                      <div className="project-visual-top">
                        <span className="project-icon">
                          <Icon size={18} />
                        </span>
                      </div>
                      <ProjectVisual type={project.visual} />
                      <span className="visual-decoration" aria-hidden="true">
                        ✳
                      </span>
                    </div>
                    <div className="project-details">
                      <p className="project-label">{project.label}</p>
                      <h3>{project.title}</h3>
                      <p className="project-description">
                        {project.description}
                      </p>
                      <div className="project-tags">
                        {project.tools.map((tool, index) => (
                          <Badge
                            key={tool}
                            variant={index === 0 ? "secondary" : "outline"}
                            radius="full"
                          >
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="section-wrap section-block approach-section"
          id="approach"
        >
          <SectionHeading
            eyebrow="How I work"
            title="From signal to solution."
            description="A practical process for finding tracking issues, understanding their impact, and confirming the fix."
          />
          <div className="approach-grid">
            {approach.map((step) => {
              const Icon = step.icon;
              return (
                <article className="approach-card" key={step.title}>
                  <div className="approach-icon">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section className="section-wrap section-block toolkit-section" id="toolkit">
          <SectionHeading
            eyebrow="Things in my toolkit"
            title="The practical stuff."
            description="A mix of security know-how, IT fundamentals, and tools for making things happen."
          />
          <div className="toolkit-grid">
            {skills.map((group) => {
              const Icon = group.icon;
              return (
                <article className="toolkit-card" key={group.title}>
                  <div className="toolkit-card-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{group.title}</h3>
                  <div className="toolkit-badges">
                    {group.badges.map(([label, variant]) => (
                      <Badge key={label} variant={variant} radius="full">
                        {label}
                      </Badge>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

      </main>

      <footer className="site-footer section-wrap">
        <a
          className="wordmark"
          href="#home"
          aria-label="Hakimi Ahmad, back to top"
        >
          <span className="wordmark-icon">
            <Cat size={17} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span>Hakimi Ahmad</span>
        </a>
        <p>Made with curiosity and a little bit of code.</p>
        <span>© {new Date().getFullYear()} Hakimi Ahmad</span>
      </footer>
    </>
  );
}

export default App;
