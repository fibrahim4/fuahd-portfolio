import Image from "next/image";

const featuredProjects = [
  {
    title: "Resume AI Grader",
    summary:
      "An AI-powered resume review experience designed to evaluate ATS readiness, keyword quality, and narrative impact with practical, actionable feedback.",
    stack: ["Python", "LLM APIs", "Prompt Engineering", "UX Writing"],
    github: "https://github.com",
    live: null,
    accent: "signal"
  },
  {
    title: "AI Gym Coach",
    summary:
      "A fitness-oriented AI product concept that blends personalized digital coaching, habit support, and engaging user experience design.",
    stack: ["Web Development", "AI Workflows", "Product Design", "Wellness"],
    github: "https://github.com/fibrahim4/Ai-Gym-coach",
    live: null,
    accent: "aura"
  },
  {
    title: "Student Registrar System",
    summary:
      "A structured system for managing student records and workflows, showing comfort with data modeling, application logic, and information architecture.",
    stack: ["Databases", "Python", "SQL", "Systems Thinking"],
    github: "https://github.com",
    live: null,
    accent: "grid"
  }
] as const;

const signalPoints = [
  {
    value: "AI + Product",
    label: "Building practical experiences, not just demos."
  },
  {
    value: "Data + Systems",
    label: "Comfortable with pipelines, structure, and reporting."
  },
  {
    value: "Brand + Presence",
    label: "Technical work shaped by audience and presentation."
  }
] as const;

const experience = [
  {
    role: "AI Trainer",
    company: "Handshake",
    period: "Apr 2026 - Present",
    detail:
      "Partnering with advanced AI research efforts to evaluate LLM reasoning quality, shape domain-specific prompts, and improve model performance through careful technical review."
  },
  {
    role: "IT Data Analytics Intern",
    company: "Indianapolis Motor Speedway",
    period: "May 2025 - Aug 2025",
    detail:
      "Built telemetry tracking workflows and Python/SQL reporting pipelines that cut report creation from three hours to twenty minutes."
  },
  {
    role: "Data Analyst & Database Administrator",
    company: "Amenity Home Care Empower",
    period: "Jan 2023 - Dec 2024",
    detail:
      "Managed patient data systems, built ETL automations, and created Power BI reporting that improved accuracy, visibility, and decision-making."
  },
  {
    role: "Technology Mentor & STEM Educator",
    company: "Indianapolis Urban League",
    period: "Sep 2022 - Present",
    detail:
      "Teaching Python, databases, and career-focused technical skills to students through hands-on mentoring and workshop-based instruction."
  }
] as const;

const skills = [
  "Python",
  "SQL",
  "JavaScript",
  "HTML/CSS",
  "LLMs",
  "Prompt Engineering",
  "Deep Learning",
  "Power BI",
  "PostgreSQL",
  "MySQL",
  "ETL",
  "Full-Stack Web Development",
  "Software Testing",
  "Technical Documentation"
] as const;

const focusAreas = [
  "AI-powered products",
  "Full-stack web development",
  "Data systems and analytics",
  "Creator-driven digital brands"
] as const;

export default function Home() {
  return (
    <main className="page-shell">
      <div className="scanlines" />
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />
      <div className="ambient ambient-center" />

      <section className="hero">
        <nav className="topbar">
          <div className="brand-lockup">
            <span className="brand">FU/01</span>
            <span className="status-pill">Available for internships and collaborations</span>
          </div>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="kicker-dot" />
              Indianapolis-based software builder
            </div>
            <p className="eyebrow">AI / Software / Digital Experiences</p>
            <h1>
              Fuahd Ibrahim builds sleek, useful products at the intersection
              of software, AI, and personal brand.
            </h1>
            <p className="lede">
              I&apos;m a software development student, builder, and content
              creator based in Indianapolis. I specialize in web development,
              AI-driven projects, and digital experiences that solve real
              problems with clarity and style.
            </p>

            <div className="cta-row">
              <a className="button primary" href="#contact">
                Let&apos;s Connect
              </a>
              <a
                className="button secondary"
                href="/Fuahd-A-Ibrahim-Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Download Resume
              </a>
            </div>

            <div className="meta-strip">
              <div>
                <span className="meta-label">Based In</span>
                <strong>Indianapolis, IN</strong>
              </div>
              <div>
                <span className="meta-label">Focus</span>
                <strong>AI, Web, Data Systems</strong>
              </div>
              <div>
                <span className="meta-label">Current Path</span>
                <strong>CS + Artificial Intelligence</strong>
              </div>
            </div>

            <div className="signal-grid">
              {signalPoints.map((item) => (
                <article key={item.value} className="signal-card">
                  <strong>{item.value}</strong>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-card">
            <div className="portrait-frame">
              <Image
                src="/headshot.jpg"
                alt="Portrait of Fuahd Ibrahim"
                fill
                priority
                className="portrait-image"
                sizes="(max-width: 980px) 100vw, 33vw"
              />
              <div className="portrait-glow" />
            </div>

            <div className="quick-panel">
              <p className="panel-title">Digital Presence</p>
              <a href="https://www.linkedin.com/in/fuahd-ibrahim-6665a233b" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/fibrahim4" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="mailto:faibrahi@iu.edu">faibrahi@iu.edu</a>
            </div>

            <div className="hero-quote">
              <p>
                I care about products that feel sharp, communicate confidence,
                and solve real problems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>A technical profile with creative range.</h2>
        </div>
        <div className="about-grid">
          <article className="glass-card">
            <p>
              My background in software engineering and fitness content creation
              gives me a blend of technical depth, creative instinct, and
              audience awareness. I care about building products that perform
              well, look intentional, and create measurable value.
            </p>
          </article>
          <article className="glass-card">
            <p>
              I&apos;m especially interested in AI-powered tooling, full-stack
              product design, and systems that help people make better
              decisions. Whether I&apos;m building data workflows or polished
              interfaces, I focus on utility, clarity, and momentum.
            </p>
          </article>
        </div>
        <div className="focus-row">
          {focusAreas.map((area) => (
            <span key={area}>{area}</span>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Featured Work</p>
          <h2>Projects that show product thinking, technical range, and execution.</h2>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <article key={project.title} className={`project-card ${project.accent}`}>
              <div className="project-surface" />
              <div className="project-content">
                <div className="project-topline">
                  <span className="project-index">0{index + 1}</span>
                  <span className="project-state">Featured build</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live Demo
                    </a>
                  ) : (
                    <span>Live demo coming soon</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Applying software, analytics, and mentorship in real environments.</h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article key={`${item.company}-${item.role}`} className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-copy">
                <p className="timeline-period">{item.period}</p>
                <h3>
                  {item.role} <span>@ {item.company}</span>
                </h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Built for modern software, AI workflows, and data-driven products.</h2>
        </div>
        <div className="skills-cloud">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section">
        <article className="statement-band">
          <p className="eyebrow">Positioning</p>
          <h2>
            A portfolio built to show both technical credibility and strong
            presentation.
          </h2>
          <p>
            This site is designed to help me stand out for internships,
            collaborations, and modern software opportunities where execution,
            polish, and communication all matter.
          </p>
        </article>
      </section>

      <section className="section split-section">
        <article className="resume-panel">
          <p className="eyebrow">Resume</p>
          <h2>Want the full background?</h2>
          <p>
            Download my resume for a deeper look at my education, hands-on
            experience, technical projects, and certifications.
          </p>
          <a
            className="button primary"
            href="/Fuahd-A-Ibrahim-Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Open Resume PDF
          </a>
        </article>

        <article className="education-panel">
          <p className="eyebrow">Education</p>
          <div className="education-stack">
            <div>
              <h3>Indiana University Indianapolis</h3>
              <p>B.S. Computer Science & Artificial Intelligence</p>
              <span>Expected May 2027</span>
            </div>
            <div>
              <h3>Harvard Online</h3>
              <p>Certification Program - Computer Science & AI</p>
              <span>In Progress</span>
            </div>
            <div>
              <h3>Ivy Tech Community College of Indiana</h3>
              <p>A.S. Software Development, Cum Laude</p>
              <span>Graduated Dec 2024</span>
            </div>
          </div>
        </article>
      </section>

      <section className="section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something meaningful.</h2>
        </div>
        <div className="contact-grid">
          <article className="contact-card">
            <p>
              I&apos;m open to internships, collaborations, freelance work, and
              opportunities where software, AI, and strong presentation matter.
            </p>
            <div className="contact-links">
              <a href="mailto:faibrahi@iu.edu">faibrahi@iu.edu</a>
              <a href="https://www.linkedin.com/in/fuahd-ibrahim-6665a233b" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/fibrahim4" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </article>

          <form
            className="contact-form"
            action="https://formsubmit.co/faibrahi@iu.edu"
            method="POST"
          >
            <input type="hidden" name="_subject" value="New portfolio inquiry for Fuahd Ibrahim" />
            <input type="hidden" name="_captcha" value="false" />
            <label>
              Name
              <input type="text" name="name" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="you@example.com" required />
            </label>
            <label>
              Message
              <textarea
                name="message"
                placeholder="Tell me a little about your idea, role, or opportunity."
                rows={5}
                required
              />
            </label>
            <button className="button primary" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
