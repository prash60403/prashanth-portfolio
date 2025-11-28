
import "./App.css";
import {
  personalInfo,
  skills,
  projects,
  experience,
  education,
  achievements,
} from "./data";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">{personalInfo.name}</div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-intro">Hi, I'm</p>
        <h1>{personalInfo.name}</h1>
        <h2>{personalInfo.role}</h2>
        <p className="hero-description">{personalInfo.description}</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View Projects
          </a>
          <a href="#contact" className="btn secondary">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>
      <p>
        I'm a final-year Computer Science and Data Science student based in{" "}
        {personalInfo.location}. I enjoy building full stack applications,
        solving real-world problems with AI/ML, and Devops and continuously learning new
        technologies.
      </p>
      <p>
        I have worked on multiple projects like course recommendation systems,
        autism prediction, blood detection, and agro management systems, and I’m
        actively exploring MLOps, cloud, and scalable architectures.
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        <SkillCategory title="Languages" items={skills.languages} />
        <SkillCategory title="Frontend" items={skills.frontend} />
        <SkillCategory title="Backend" items={skills.backend} />
        <SkillCategory title="Databases" items={skills.databases} />
        <SkillCategory title="Machine Learning" items={skills.ml} />
        <SkillCategory title="Tools & Platforms" items={skills.tools} />
        <SkillCategory title="Devops" items={skills.Devops} />
      </div>
    </section>
  );
}

function SkillCategory({ title, items }) {
  return (
    <div className="skill-card">
      <h3>{title}</h3>
      <div className="skill-tags">
        {items.map((skill) => (
          <span key={skill} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <h3>{project.title}</h3>
            <p className="project-tech">{project.tech.join(" • ")}</p>
            <p>{project.description}</p>
            {project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        {experience.map((exp) => (
          <div key={exp.company} className="timeline-item">
            <h3>{exp.role}</h3>
            <p className="timeline-company">{exp.company}</p>
            <p className="timeline-period">{exp.period}</p>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>
      <div className="timeline">
        {education.map((edu) => (
          <div key={edu.institute} className="timeline-item">
            <h3>{edu.degree}</h3>
            <p className="timeline-company">{edu.institute}</p>
            <p className="timeline-period">{edu.period}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="section">
      <h2 className="section-title">Achievements & Involvement</h2>
      <ul className="achievement-list">
        {achievements.map((item, index) => (
          <li key={index} className="achievement-item">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>
      <p>
        I'm open to internships, full-time roles, and freelance opportunities in
        full stack development, data science, and AI.
      </p>
      <div className="contact-details">
        <p>
          <strong>Email:</strong> {personalInfo.email}
        </p>
        <p>
          <strong>Location:</strong> {personalInfo.location}
        </p>
      </div>
      <div className="contact-links">
        <a
          href={`mailto:${personalInfo.email}`}
          className="btn primary"
        >
          Send Email
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn secondary"
        >
          LinkedIn
        </a>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn secondary"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
    </footer>
  );
}

export default App;
