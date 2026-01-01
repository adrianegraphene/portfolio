import * as React from "react"
import site from "../data/site"

const IndexPage = () => {
  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">
          <div className="brand-mark">AG</div>
          <div>
            <p className="brand-name">{site.name}</p>
            <p className="brand-role">{site.role}</p>
          </div>
        </div>
        <nav className="nav" aria-label="Primary">
          <a href="#impact">Impact</a>
          <a href="#work">Work</a>
          <a href="#about">Background</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <a className="btn ghost" href={site.links.linkedinPdf}>
            LinkedIn PDF
          </a>
          <a className="btn primary" href={site.links.resume}>
            Resume
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy reveal" style={{ animationDelay: "0.05s" }}>
            <p className="eyebrow">{site.availability}</p>
            <h1>{site.heroTitle}</h1>
            <p className="lede">{site.summary}</p>
            <p className="mission">{site.mission}</p>
            <div className="hero-actions">
              <a className="btn primary" href={site.links.email}>
                Let&apos;s talk
              </a>
              <a className="btn ghost" href={site.links.resume}>
                Download resume
              </a>
            </div>
            <div className="meta-grid">
              <div>
                <p className="meta-label">Based in</p>
                <p className="meta-value">{site.location}</p>
              </div>
              <div>
                <p className="meta-label">Email</p>
                <p className="meta-value">{site.links.email.replace("mailto:", "")}</p>
              </div>
              <div>
                <p className="meta-label">LinkedIn</p>
                <p className="meta-value">
                  <a href={site.links.linkedin}>Profile</a>
                </p>
              </div>
            </div>
          </div>
          <div className="hero-card reveal" style={{ animationDelay: "0.15s" }}>
            <h2>Focus areas</h2>
            <ul className="focus-list">
              {site.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="card-links">
              <a className="text-link" href={site.links.fyncom}>
                FynCom
              </a>
              <a className="text-link" href={site.links.karmacall}>
                KarmaCall
              </a>
              <a className="text-link" href={site.links.resume}>
                Resume PDF
              </a>
            </div>
          </div>
        </section>

        <section className="section impact" id="impact">
          <div className="section-header">
            <div>
              <p className="eyebrow">Proof of work</p>
              <h2>Impact across trust infrastructure and rewards</h2>
            </div>
          </div>
          <div className="impact-grid">
            {site.impact.map((item, index) => (
              <div
                className="impact-card reveal"
                style={{ animationDelay: `${0.08 + index * 0.06}s` }}
                key={item.label}
              >
                <p className="meta-label">{item.label}</p>
                <p className="impact-value">{item.value}</p>
                <p className="meta-value">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="work">
          <div className="section-header">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Featured platforms</h2>
            </div>
            <a className="btn ghost" href={site.links.github}>
              View GitHub
            </a>
          </div>
          <div className="project-grid">
            {site.projects.map((project, index) => (
              <article
                className="project-card reveal"
                style={{ animationDelay: `${0.1 + index * 0.08}s` }}
                key={project.title}
              >
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="project-meta">
                  <div className="tag-row">
                    {project.stack.map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <a className="text-link" href={project.link}>
                    Visit project
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-header">
            <div>
              <p className="eyebrow">Background</p>
              <h2>Founder-led engineering with research depth</h2>
            </div>
          </div>
          <div className="about-grid">
            <div className="about-card reveal" style={{ animationDelay: "0.05s" }}>
              <h3>Profile</h3>
              <ul>
                {site.about.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="about-card reveal" style={{ animationDelay: "0.12s" }}>
              <h3>Credentials</h3>
              <ul>
                {site.credentials.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="timeline">
            {site.experience.map((role, index) => (
              <div
                className="timeline-item reveal"
                style={{ animationDelay: `${0.1 + index * 0.08}s` }}
                key={`${role.role}-${role.company}`}
              >
                <div>
                  <p className="meta-label">{role.time}</p>
                  <h3>{role.role}</h3>
                  <p className="meta-value">{role.company}</p>
                </div>
                <p>{role.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-header">
            <div>
              <p className="eyebrow">Skill set</p>
              <h2>Systems, product, and platform integrity</h2>
            </div>
          </div>
          <div className="skills-grid">
            {site.skills.map((skill, index) => (
              <div
                className="skill-chip reveal"
                style={{ animationDelay: `${0.05 + index * 0.03}s` }}
                key={skill}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="contact-card reveal" style={{ animationDelay: "0.1s" }}>
            <div>
              <p className="eyebrow">Let&apos;s build something</p>
              <h2>Ready when you are.</h2>
              <p>
                Reach out for Trust and Safety leadership, anti-fraud systems, or
                product engineering collaborations.
              </p>
            </div>
            <div className="contact-actions">
              <a className="btn primary" href={site.links.email}>
                Email me
              </a>
              <a className="btn ghost" href={site.links.linkedin}>
                LinkedIn
              </a>
              <a className="btn ghost" href={site.links.resume}>
                Resume PDF
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          Copyright {new Date().getFullYear()} {site.name}. Built with Gatsby and
          shipped on Netlify.
        </p>
      </footer>
    </div>
  )
}

export const Head = () => (
  <>
    <title>{site.name} | Portfolio</title>
    <meta name="description" content={site.summary} />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </>
)

export default IndexPage
