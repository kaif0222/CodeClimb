import Link from "next/link";

const learningPaths = [
  {
    number: "01",
    title: "Python foundations",
    description: "Build a steady base with values, strings, collections, and control flow.",
    topics: "6 topics",
    tone: "peach",
    icon: "{}",
  },
  {
    number: "02",
    title: "Write better programs",
    description: "Practice functions, exceptions, files, modules, and object-oriented code.",
    topics: "8 topics",
    tone: "lavender",
    icon: "↗",
  },
  {
    number: "03",
    title: "Think like an expert",
    description: "Explore algorithms, concurrency, security, and Python’s deeper rules.",
    topics: "6 topics",
    tone: "mint",
    icon: "⌘",
  },
];

const stages = ["Beginner", "Elementary", "Intermediate", "Advanced", "Expert"];

function ClimbMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path d="M6 23.5 13.5 16l4.5 4.5L26 12.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 12.5h6v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7" cy="24" r="2" fill="currentColor" />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <Link href="/" className="brand" aria-label="CodeClimb home">
          <ClimbMark />
          <span>codeclimb</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link className="nav-link active" href="/">Overview</Link>
          <Link className="nav-link" href="/practice">Practice</Link>
          <a className="nav-link" href="#curriculum">Topics</a>
          <a className="nav-link" href="#your-starting-point">Progress</a>
        </nav>
        <Link href="/practice" className="topbar-cta">Start practicing <span aria-hidden="true">↗</span></Link>
      </header>

      <section className="welcome-row">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PYTHON LEARNING SPACE</p>
          <h1>Small steps.<br /><span>Stronger code.</span></h1>
          <p className="hero-copy">Get comfortable with Python through focused questions, clear explanations, and a path that grows with you.</p>
          <div className="hero-actions">
            <Link href="/practice" className="button button-primary">Find your next question <span aria-hidden="true">→</span></Link>
            <a href="#curriculum" className="text-link">Explore the learning path <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note"><span className="note-check">✓</span> Learn at your pace, one concept at a time</div>
        </div>

        <div className="hero-art" aria-label="Illustration of a Python learning path climbing a mountain">
          <div className="art-sun" />
          <div className="art-label label-top">KEEP GOING <span>✳</span></div>
          <div className="mountain mountain-back" />
          <div className="mountain mountain-front" />
          <div className="path-line" />
          <div className="path-dot dot-one"><span>01</span></div>
          <div className="path-dot dot-two"><span>02</span></div>
          <div className="path-dot dot-three"><span>03</span></div>
          <div className="flag"><span>↑</span></div>
          <div className="art-sticker"><span className="sticker-icon">Py</span><span>Practice<br />makes progress</span></div>
          <div className="art-caption">YOUR NEXT STEP<br /><strong>is closer than it feels.</strong></div>
        </div>
      </section>

      <section className="progress-strip" id="your-starting-point" aria-label="Learning path overview">
        <div className="progress-intro">
          <span className="progress-icon">✦</span>
          <div><p className="mini-label">YOUR STARTING POINT</p><h2>Every expert starts somewhere.</h2></div>
        </div>
        <div className="path-stages" aria-label="Five difficulty stages">
          {stages.map((stage, index) => (
            <div className={`stage ${index === 0 ? "stage-current" : ""}`} key={stage}>
              <span className="stage-node">{index === 0 ? "✓" : String(index + 1).padStart(2, "0")}</span>
              <span className="stage-name">{stage}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-heading" id="curriculum">
        <div>
          <p className="eyebrow">A PATH THAT MAKES SENSE</p>
          <h2>Choose a place to begin.</h2>
        </div>
        <p className="section-aside">Move through Python from the essentials to the details that make you a confident problem solver.</p>
      </section>

      <section className="path-grid" aria-label="Python learning paths">
        {learningPaths.map((path) => (
          <article className={`path-card ${path.tone}`} key={path.number}>
            <div className="card-topline"><span className="card-number">PATH {path.number}</span><span className="card-icon" aria-hidden="true">{path.icon}</span></div>
            <div className="card-copy"><h3>{path.title}</h3><p>{path.description}</p></div>
            <div className="card-bottom"><span>{path.topics}</span><Link href="/practice" aria-label={`Practice ${path.title}`}>Explore <span aria-hidden="true">↗</span></Link></div>
          </article>
        ))}
      </section>

      <section className="session-banner">
        <div className="banner-orbit orbit-one" /><div className="banner-orbit orbit-two" />
        <div className="banner-content">
          <p className="eyebrow eyebrow-light">READY WHEN YOU ARE</p>
          <h2>Turn five minutes<br />into a little more confidence.</h2>
          <p>Pick a topic, answer at your own pace, and learn from every choice.</p>
        </div>
        <Link href="/practice" className="button button-light">Set up a practice session <span aria-hidden="true">→</span></Link>
        <span className="banner-sparkle sparkle-a" aria-hidden="true">✳</span><span className="banner-sparkle sparkle-b" aria-hidden="true">✦</span>
      </section>

      <footer className="footer"><Link href="/" className="brand footer-brand"><ClimbMark /><span>codeclimb</span></Link><span>Keep learning. Keep climbing.</span><span>Made for curious minds <span className="heart">♥</span></span></footer>
    </main>
  );
}
