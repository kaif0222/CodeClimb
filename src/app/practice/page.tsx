import Link from "next/link";

const topics = [
  ["all", "All Python topics"],
  ["PY-FND", "Programming foundations"],
  ["PY-TYP", "Values, names, and types"],
  ["PY-OPR", "Operators and expressions"],
  ["PY-STR", "Strings and text"],
  ["PY-COL", "Core collections"],
  ["PY-FLW", "Control flow"],
  ["PY-FUN", "Functions"],
  ["PY-ERR", "Errors and exceptions"],
  ["PY-MOD", "Modules and environments"],
  ["PY-FIL", "Files and data formats"],
  ["PY-OOP", "Object-oriented programming"],
  ["PY-ITR", "Iteration and generators"],
  ["PY-DEC", "Decorators and context managers"],
  ["PY-HNT", "Type hints and data modeling"],
  ["PY-STL", "Standard library"],
  ["PY-TST", "Testing and code quality"],
  ["PY-ALG", "Algorithms and data structures"],
  ["PY-SEM", "Advanced language semantics"],
  ["PY-CON", "Concurrency and async"],
  ["PY-SEC", "Security and deployment"],
];

const difficulties = ["Any level", "Beginner", "Elementary", "Intermediate", "Advanced", "Expert"];
const counts = ["5", "10", "15", "20"];

export default function PracticePage() {
  return (
    <main className="practice-page">
      <header className="topbar site-shell">
        <Link href="/" className="brand" aria-label="CodeClimb home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none"><path d="M6 23.5 13.5 16l4.5 4.5L26 12.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 12.5h6v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="7" cy="24" r="2" fill="currentColor" /></svg>
          </span>
          <span>codeclimb</span>
        </Link>
        <Link href="/" className="topbar-cta"><span aria-hidden="true">⌂</span> Back to overview</Link>
      </header>

      <div className="practice-main">
        <Link href="/" className="back-link"><span aria-hidden="true">←</span> Your learning space</Link>
        <section className="practice-header">
          <p className="eyebrow"><span className="eyebrow-dot" /> PRACTICE AT YOUR PACE</p>
          <h1>Let’s find the right next question.</h1>
          <p>Choose what you want to work on and how long you have. We’ll keep your session focused and explain every answer.</p>
        </section>

        <section className="setup-card" aria-labelledby="session-heading">
          <h2 id="session-heading">Set up a practice session</h2>
          <p>Keep it short, or settle in for a deeper review.</p>
          <form action="/practice" method="get">
            <div className="setup-grid">
              <label className="field-label" htmlFor="topic">Topic
                <select id="topic" name="topic" defaultValue="all">
                  {topics.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                </select>
              </label>
              <label className="field-label" htmlFor="difficulty">Difficulty
                <select id="difficulty" name="difficulty" defaultValue="any level">
                  {difficulties.map((level) => <option value={level.toLowerCase()} key={level}>{level}</option>)}
                </select>
              </label>
              <label className="field-label" htmlFor="count">Questions
                <select id="count" name="count" defaultValue="10">
                  {counts.map((number) => <option value={number} key={number}>{number} questions</option>)}
                </select>
              </label>
            </div>
            <div className="setup-actions"><button type="submit" className="button button-primary">Start this session <span aria-hidden="true">→</span></button></div>
          </form>
        </section>

        <aside className="empty-state" aria-live="polite">
          <strong>Your Python practice set is being prepared.</strong>
          <p>The learning path is ready. The first question sets will appear here once they’re available for practice.</p>
        </aside>
      </div>
    </main>
  );
}
