import { useState } from 'react';

const SKILLS = [
  {
    group: 'Web Development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vite', 'GitHub Pages'],
  },
  {
    group: 'Backend & Data',
    items: ['Python', 'Flask', 'SQL', 'MySQL', 'Tkinter'],
  },
  {
    group: 'Design & Tools',
    items: ['UI/UX Design', 'Figma', 'Git', 'GitHub', 'Markdown', 'Command Line'],
  },
  {
    group: 'Exploring',
    items: ['Game Development', 'Interactive Canvas', 'Data Structures'],
  },
];

const PROJECTS = [
  {
    title: 'WealthWise Finance Manager',
    tag: 'Full-Stack Web',
    description:
      'Personal finance web app built with Flask, Python, HTML, CSS, and SQL featuring multi-user login, income/expense tracking, and interactive visual summaries.',
    stack: ['Python', 'Flask', 'SQL', 'HTML/CSS'],
    repo: 'https://github.com/Sufiyan-Shiraj/WealthWise-Finance-Manager',
  },
  {
    title: 'Invoicefy Billing Solutions',
    tag: 'Desktop App',
    description:
      'Desktop billing system built using Python (Tkinter) and MySQL allowing small businesses to generate invoices and manage customer records.',
    stack: ['Python', 'Tkinter', 'MySQL'],
    repo: 'https://github.com/Sufiyan-Shiraj/Invoicefy-Billing-Solutions',
  },
  {
    title: 'LinkedIn Editorial Redesign',
    tag: 'UI / Front-End',
    description:
      'Unofficial editorial redesign concept for LinkedIn exploring cleaner typography, spatial hierarchy, and calmer visual focus.',
    stack: ['HTML', 'CSS', 'UI/UX'],
    repo: 'https://github.com/Sufiyan-Shiraj/linkedin-redesign',
    live: 'https://sufiyan-shiraj.github.io/linkedin-redesign/',
  },
  {
    title: 'Blasphemous One Save Analyser',
    tag: 'Utility',
    description:
      'Game save file inspection tool built for exploring and analyzing player progress data.',
    stack: ['Game Dev', 'Tooling'],
    repo: 'https://github.com/Sufiyan-Shiraj/Blasphemous-one-save-analyser',
  },
  {
    title: 'CatLog',
    tag: 'Web Project',
    description:
      'Public web application published on GitHub showcasing front-end development and rapid prototyping.',
    stack: ['Web', 'JavaScript'],
    repo: 'https://github.com/Sufiyan-Shiraj/CatLog',
  },
  {
    title: 'React To-Do & Tic-Tac-Toe',
    tag: 'React.js',
    description:
      'Interactive React + Vite apps featuring state management, localStorage persistence, move-history time travel, and responsive dark/light interfaces.',
    stack: ['React', 'Vite', 'CSS3'],
    repo: 'https://github.com/Sufiyan-Shiraj/cl-react-todo',
    live: 'https://sufiyan-shiraj.github.io/cl-react-todo/',
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const tags = ['All', 'Full-Stack Web', 'UI / Front-End', 'React.js', 'Desktop App', 'Utility'];

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.tag === activeFilter);

  return (
    <div className="site">
      <header className="nav">
        <a className="brand" href="#top">
          SSM<span className="dot">.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">Adi Shankara Institute of Engineering &amp; Technology · CSE</p>
          <h1>
            Sufiyan Shiraj <br />
            <span className="accent">Mohammed</span>
          </h1>
          <p className="intro">
            Second-year (S4) Computer Science student building clean web applications, thoughtful UI/UX
            concepts, and Python utilities while learning and contributing with the μLearn community.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">View Projects</a>
            <a
              className="btn ghost"
              href="https://github.com/Sufiyan-Shiraj"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Profile
            </a>
            <button
              type="button"
              className="btn ghost"
              onClick={() => window.print()}
            >
              Print Resume
            </button>
          </div>
          <div className="meta-strip">
            <div>
              <span className="meta-label">Interest Groups</span>
              <strong>Web Dev · UI/UX · Game Dev</strong>
            </div>
            <div>
              <span className="meta-label">μLearn ID</span>
              <strong>sufiyanshirajmohammed-1@mulearn</strong>
            </div>
            <div>
              <span className="meta-label">Availability</span>
              <strong>Open to Work &amp; Gigs</strong>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head">
            <p className="eyebrow">Toolkit</p>
            <h2>Skills &amp; Technologies</h2>
          </div>
          <div className="skills-grid">
            {SKILLS.map((group) => (
              <article key={group.group} className="skill-card">
                <h3>{group.group}</h3>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span key={item} className="chip">{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-head row">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2>Projects</h2>
            </div>
            <div className="filter-row" role="group" aria-label="Filter projects">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`filter-pill${activeFilter === tag ? ' active' : ''}`}
                  onClick={() => setActiveFilter(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-top">
                  <span className="project-tag">{project.tag}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="chip-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip subtle">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.repo} target="_blank" rel="noopener noreferrer">
                    GitHub Repo →
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      Live Demo →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="resume" className="section">
          <div className="section-head">
            <p className="eyebrow">Background</p>
            <h2>Resume Snapshot</h2>
          </div>
          <div className="resume-grid">
            <div className="resume-card">
              <h3>Education</h3>
              <div className="timeline-item">
                <strong>B.Tech in Computer Science &amp; Engineering</strong>
                <span>Adi Shankara Institute of Engineering and Technology (ASI)</span>
                <p>2nd Year (S4) Student · Actively exploring software engineering, UI/UX, and game development.</p>
              </div>
            </div>
            <div className="resume-card">
              <h3>Community &amp; Learning</h3>
              <div className="timeline-item">
                <strong>GTech μLearn Member (Level 2)</strong>
                <span>sufiyanshirajmohammed-1@mulearn · Joined 2026</span>
                <p>
                  Participating in Web Development, UI/UX, and Game Dev interest groups while shipping
                  hands-on front-end and open-source projects on GitHub.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-card">
          <p className="eyebrow">Let’s Connect</p>
          <h2>Have an idea or collaboration in mind?</h2>
          <p>
            I’m always happy to collaborate on web projects, design concepts, and student developer builds.
          </p>
          <div className="hero-actions center">
            <a className="btn primary" href="mailto:sufiyanshiraj@gmail.com">
              Email Me
            </a>
            <a
              className="btn ghost"
              href="https://github.com/Sufiyan-Shiraj"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Sufiyan-Shiraj
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Sufiyan Shiraj Mohammed · Built with React &amp; Vite</p>
      </footer>
    </div>
  );
}
