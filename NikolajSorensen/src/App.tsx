import './App.css'

const currentYear = new Date().getFullYear()

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      fill="none"
      viewBox="0 0 20 20"
    >
      <path d="M4.5 15.5 15 5m0 0H6m9 0v9" />
    </svg>
  )
}

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a aria-label="Nikolaj Sorensen, home" className="wordmark" href="#top">
          <span className="wordmark-mark">N.</span>
          <span>Nikolaj Sorensen</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a className="nav-contact" href="#contact">
            Get in touch <ArrowIcon />
          </a>
        </nav>
      </header>

      <main id="top">
        <section aria-labelledby="intro-title" className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              A little corner of the internet
            </p>
            <h1 id="intro-title">
              Thoughtful work,
              <br />
              <span>made with care.</span>
            </h1>
            <p className="hero-description">
              I’m Nikolaj, a developer interested in making the web feel a
              little more useful, clear, and human.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="text-link" href="#about">
                A bit about me
              </a>
            </div>
          </div>

          <div aria-hidden="true" className="hero-art">
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <div className="art-sun" />
            <div className="art-label art-label-top">PERSONAL PORTFOLIO</div>
            <div className="art-monogram">N<span>.</span></div>
            <div className="art-label art-label-bottom">
              <span>IDEAS INTO INTERFACES</span>
              <span>01 — 26</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="about-title" className="content-section about-section" id="about">
          <div className="section-heading">
            <p className="section-number">01 / ABOUT</p>
            <h2 id="about-title">Curious by nature. Thoughtful by design.</h2>
          </div>
          <div className="about-copy">
            <p>
              I enjoy turning ideas into simple, useful digital experiences.
              This is where I share the projects I make, things I learn, and
              details that inspire me along the way.
            </p>
            <a
              className="text-link"
              href="https://github.com/N1k50"
              rel="noreferrer"
              target="_blank"
            >
              Find me on GitHub <ArrowIcon />
            </a>
          </div>
        </section>

        <section aria-labelledby="projects-title" className="content-section projects-section" id="projects">
          <div className="section-heading">
            <p className="section-number">02 / SELECTED WORK</p>
            <h2 id="projects-title">A few things I’ve made.</h2>
          </div>
          <div className="project-placeholder">
            <span className="project-index">01</span>
            <div>
              <p className="project-kicker">YOUR NEXT FEATURED PROJECT</p>
              <h3>Make this space yours.</h3>
              <p className="project-description">
                Add a project you’re proud of, what you contributed, and a link
                where people can explore it.
              </p>
            </div>
            <span aria-hidden="true" className="placeholder-mark">+</span>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section" id="contact">
          <p className="section-number">03 / CONTACT</p>
          <div className="contact-content">
            <h2 id="contact-title">Have something in mind?</h2>
            <p>I’d be happy to hear from you. Find me on GitHub and say hello.</p>
            <a
              className="button button-light"
              href="https://github.com/N1k50"
              rel="noreferrer"
              target="_blank"
            >
              Visit my GitHub <ArrowIcon />
            </a>
          </div>
          <span aria-hidden="true" className="contact-spark">✳</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-mark">N.</span>
          <span>Nikolaj Sorensen</span>
        </a>
        <p>Made with care · {currentYear}</p>
        <a className="back-to-top" href="#top">
          Back to top ↑
        </a>
      </footer>
    </div>
  )
}

export default App
