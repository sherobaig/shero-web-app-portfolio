import { useState, type ChangeEvent, type FormEvent } from 'react'
import './App.css'
import { profile } from './data/profile'

const {
  personal_info,
  career_interests,
  technical_skills,
  professional_experience,
  major_projects,
  academic_focus,
  coursework,
  hackathons_and_extracurriculars,
  career_goals,
} = profile

type ContactFormState = {
  name: string
  email: string
  message: string
}

function App() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (status === 'sent') {
      setStatus('idle')
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.message.trim()) return

    setStatus('submitting')
    const subject = encodeURIComponent('Message from portfolio site')
    const body = encodeURIComponent(
      `Name: ${form.name || 'N/A'}\nEmail: ${form.email || 'N/A'}\n\n${form.message}`,
    )

    window.location.href = `mailto:${personal_info.email}?subject=${subject}&body=${body}`
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="app">
      <div className="bg-gradient" />
      <header className="shell header-shell">
        <div className="brand">
          <div className="brand-mark">SB</div>
          <div className="brand-text">
            <h1>{personal_info.name}</h1>
            <p>
              {personal_info.title} · {personal_info.university}
            </p>
          </div>
        </div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#academics">Academics</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-links">
          <a href={personal_info.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={personal_info.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </header>

      <main className="shell main-shell">
        {/* Hero */}
        <section className="card hero fade-in" id="about">
          <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow">Software Engineering · AI · ML · Data Science</p>
              <h2>
                Building reliable systems
                <br />
                with code and curiosity.
              </h2>
              <p className="hero-subtitle">
                I&apos;m a computer science student at the University of Kansas, focused on
                software engineering, AI, and data-driven systems. I love turning ideas into
                clean, scalable products.
              </p>
              <div className="hero-actions">
                <a
                  className="btn primary"
                  href="mailto:sherobaig@gmail.com?subject=Opportunity%20for%20Shero%20Baig"
                >
                  Contact Me
                </a>
                <a
                  className="btn ghost"
                  href={personal_info.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub
                </a>
                <a
                  className="btn ghost subtle"
                  href="/Shero-SoftwareEngineer-Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Resume
                </a>
              </div>
              <div className="hero-meta">
                <span>{personal_info.location}</span>
                <span>Graduating {personal_info.graduation}</span>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-photo-wrapper">
                <img src="/profile.png" alt={personal_info.name} className="hero-photo" />
                <div className="hero-orbit hero-orbit-top" />
                <div className="hero-orbit hero-orbit-bottom" />
              </div>
              <div className="hero-stats">
                <div className="stat-pill">
                  <span className="stat-label">GPA</span>
                  <span className="stat-value">3.70</span>
                </div>
                <div className="stat-pill">
                  <span className="stat-label">Graduation</span>
                  <span className="stat-value">{personal_info.graduation}</span>
                </div>
                <div className="stat-pill">
                  <span className="stat-label">Open to</span>
                  <span className="stat-value">SWE · AI/ML · Data</span>
                </div>
              </div>
              <div className="hero-tags">
                {academic_focus.slice(0, 4).map((focus) => (
                  <span key={focus} className="tag hero-tag">
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section fade-in" id="skills">
          <div className="section-header">
            <h3>🚀 Technical Skills</h3>
            <p>
              A practical toolkit across software engineering, machine learning, and systems,
              built through coursework, internships, and self-driven projects.
            </p>
          </div>
          <div className="grid skills-grid">
            <SkillGroup label="💻 Languages" items={technical_skills.languages} />
            <SkillGroup label="🌐 Web & Frameworks" items={technical_skills.frameworks} />
            <SkillGroup label="📊 Data & Visualization" items={technical_skills.data_tools} />
            <SkillGroup label="🧠 AI & ML" items={technical_skills.ai_ml} />
            <SkillGroup label="🛠 Tools & Platforms" items={technical_skills.tools} />
            <SkillGroup label="📚 Core CS & Systems" items={technical_skills.other_core} />
          </div>
        </section>

        {/* Experience */}
        <section className="section fade-in" id="experience">
          <div className="section-header">
            <h3>🛰 Experience</h3>
            <p>Hands-on roles where I owned problems end-to-end and shipped value.</p>
          </div>
          <div className="timeline">
            {professional_experience.map((exp) => (
              <article key={exp.company + exp.role} className="card timeline-item">
                <div className="timeline-meta">
                  <h4>{exp.role}</h4>
                  <p>
                    {exp.company} · {exp.location}
                  </p>
                  <span className="chip">
                    {exp.start} — {exp.end}
                  </span>
                </div>
                <ul>
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section fade-in" id="projects">
          <div className="section-header">
            <h3>🧪 Highlighted Projects</h3>
            <p>
              A sample of the systems, interfaces, and experiments I&apos;ve built across software
              engineering, AI, and security.
            </p>
          </div>
          <div className="grid projects-grid">
            {major_projects.map((project) => (
              <article key={project.name} className="card project-card">
                <div className="project-header">
                  <h4>{project.name}</h4>
                  <span className="chip subtle">{project.course}</span>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
                {'link' in project && project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    {typeof project.link === 'string' && project.link.includes('github.com')
                      ? 'View on GitHub ↗'
                      : 'Open project ↗'}
                  </a>
                )}
                {'links' in project && Array.isArray((project as any).links) && (
                  <div className="project-links">
                    {(project as any).links.map(
                      (link: { label: string; url: string }, index: number) => (
                        <a
                          key={link.url ?? index}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link"
                        >
                          {link.label} ↗
                        </a>
                      ),
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Academics & Goals */}
        <section className="section fade-in" id="academics">
          <div className="grid academics-grid">
            <div className="card">
              <h3>🎓 Academic Focus</h3>
              <p className="section-subtitle">
                Computer Science B.S., University of Kansas · GPA 3.70 · Expected May 2026
              </p>
              <div className="tags">
                {academic_focus.map((focus) => (
                  <span key={focus} className="tag">
                    {focus}
                  </span>
                ))}
              </div>
              <h4 className="mt">Selected Coursework</h4>
              <div className="course-grid">
                {coursework.map((course) => (
                  <span key={course} className="course-pill">
                    {course}
                  </span>
                ))}
              </div>
            </div>
            <div className="card">
              <h3>📡 Career Direction</h3>
              <p className="section-subtitle">
                I&apos;m drawn to teams that value learning, mentoring, and building systems that
                people rely on every day.
              </p>
              <ul>
                <li>{career_goals.short_term}</li>
                <li>{career_goals.long_term}</li>
              </ul>
              <h4 className="mt">Graduate School Interests</h4>
              <ul className="bullets-inline">
                {career_goals.graduate_school_interest.map((school) => (
                  <li key={school}>{school}</li>
                ))}
              </ul>
              <h4 className="mt">Hackathons & Extracurriculars</h4>
              <ul>
                {hackathons_and_extracurriculars.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}:</strong> {item.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section fade-in" id="contact">
          <div className="card contact-card">
            <h3>Let&apos;s Build Something</h3>
            <p className="section-subtitle">
              I&apos;m looking for opportunities in software engineering and AI where I can ship
              real impact and keep learning fast.
            </p>
            <div className="contact-layout">
              <div className="contact-grid">
                <div>
                  <p className="contact-label">Email</p>
                  <a
                    href="mailto:sherobaig@gmail.com?subject=Opportunity%20for%20Shero%20Baig"
                    className="contact-link"
                  >
                    sherobaig@gmail.com
                  </a>
                </div>
                <div>
                  <p className="contact-label">Location</p>
                  <p className="contact-text">{personal_info.location}</p>
                </div>
                <div>
                  <p className="contact-label">Links</p>
                  <div className="contact-links">
                    <a href={personal_info.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                    <a href={personal_info.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                    <a
                      href="/Shero-SoftwareEngineer-Resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Resume
                    </a>
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <p className="contact-label">Message me directly</p>
                <div className="form-row">
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    className="input"
                    autoComplete="name"
                  />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="input"
                    autoComplete="email"
                  />
                </div>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or idea you have in mind..."
                  rows={4}
                  className="textarea"
                  required
                />
                <div className="form-footer">
                  <button
                    type="submit"
                    className="btn primary"
                    disabled={status === 'submitting'}
                  >
                    {status === 'sent' ? 'Message Ready in Email' : 'Send Message'}
                  </button>
                  {status === 'sent' && (
                    <span className="form-status">
                      Your email client should have opened with the message filled in.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <p>
          © {new Date().getFullYear()} {personal_info.name}. Built with React & Vite.
        </p>
      </footer>
    </div>
  )
}

type SkillGroupProps = {
  label: string
  items: readonly string[]
}

function SkillGroup({ label, items }: SkillGroupProps) {
  return (
    <div className="card skill-card">
      <h4>{label}</h4>
      <div className="tags">
        {items.map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default App
