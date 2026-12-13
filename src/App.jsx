import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">
            한
          </span>
          <span>{content.brand}</span>
        </a>
        <nav className="main-nav" aria-label={content.accessibility.navigation}>
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#launch">
          {content.headerCta}
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero-section section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="button button-primary" href="#waitlist">
              {content.hero.cta}
              <span aria-hidden="true">→</span>
            </a>
            <div className="hero-footnote">
              <span className="footnote-dot" aria-hidden="true" />
              <span>{content.hero.dishNote}</span>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label={content.hero.imageLabel}>
            <div className="art-sun" />
            <div className="art-plate">
              <div className="rice-bowl">
                <span className="rice-grain grain-one" />
                <span className="rice-grain grain-two" />
                <span className="rice-grain grain-three" />
                <span className="rice-grain grain-four" />
              </div>
              <div className="art-food food-greens">🥬</div>
              <div className="art-food food-carrots">🥕</div>
              <div className="art-food food-tomato">🍅</div>
              <div className="art-food food-egg">🥚</div>
            </div>
            <div className="art-tag">
              <span className="tag-sparkle" aria-hidden="true">
                ✳
              </span>
              <span>
                <strong>{content.hero.dishLabel}</strong>
                <small>{content.hero.sideDishes[0]}</small>
              </span>
            </div>
            <div className="art-caption">{content.hero.sideDishes[1]}</div>
            <span className="art-doodle doodle-one" aria-hidden="true">
              ✳
            </span>
            <span className="art-doodle doodle-two" aria-hidden="true">
              ·
            </span>
          </div>
        </section>

        <section className="concerns-section section-wrap" id="concerns">
          <div className="section-heading">
            <p className="eyebrow">{content.concerns.eyebrow}</p>
            <h2>{content.concerns.title}</h2>
          </div>
          <div className="concern-list">
            {content.concerns.items.map((item, index) => (
              <article className="concern-card" key={item.text}>
                <span className="concern-number">0{index + 1}</span>
                <span className="concern-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <p>{item.text}</p>
                <span className="concern-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="benefits-section" id="benefits">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{content.benefits.eyebrow}</p>
              <h2>{content.benefits.title}</h2>
            </div>
            <div className="benefit-grid">
              {content.benefits.items.map((item, index) => (
                <article className="benefit-card" key={item.title}>
                  <span className="benefit-number">0{index + 1}</span>
                  <span className="benefit-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="card-decoration" aria-hidden="true">
                    ✳
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-wrap" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow">{content.process.eyebrow}</p>
            <h2>{content.process.title}</h2>
          </div>
          <ol className="process-list">
            {content.process.steps.map((step, index) => (
              <li className="process-step" key={step}>
                <span className="step-number">0{index + 1}</span>
                <span className="step-line" aria-hidden="true" />
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="section-heading">
            <p className="eyebrow">{content.faq.eyebrow}</p>
            <h2>{content.faq.title}</h2>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Waitlist />

        <section className="launch-section" id="launch">
          <div className="launch-inner section-wrap">
            <div className="launch-stamp" aria-hidden="true">
              <span>한끼</span>
              <span>기대해요</span>
            </div>
            <div className="launch-copy">
              <p className="eyebrow">{content.launch.eyebrow}</p>
              <h2>{content.launch.title}</h2>
              <p>{content.launch.description}</p>
              <span className="launch-note">
                <span aria-hidden="true">✳</span> {content.launch.note}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            한
          </span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer}</p>
        <a
          className="back-to-top"
          href="#home"
          aria-label={content.accessibility.backToTop}
        >
          ↑
        </a>
      </footer>
    </>
  )
}

export default App
