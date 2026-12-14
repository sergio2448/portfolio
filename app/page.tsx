import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAME,
  VITALITY_URL,
} from "./site";

const RESPONSIBILITIES = [
  {
    title: "The whole platform",
    text: "The mobile app, the company dashboard, the back office and the API behind them.",
  },
  {
    title: "Health metrics",
    text: "The platform reads data from the Vitality+ ring, band and scale, and from the wearables people already own. I trained as a mathematician, and this is the part of the work I stay closest to.",
  },
  {
    title: "Privacy",
    text: "The platform is designed with the requirements of the EU GDPR and the Swiss nFADP in mind. Data is hosted in the EU. Employers only see aggregated, anonymised results.",
  },
  {
    title: "AI in production",
    text: "It answers wellbeing questions from each person's own data. It does not diagnose.",
  },
];

// The "Writing" section is added as one more row once the article exists.
export default function Home() {
  return (
    <div className="frame">
      <nav>
        <span>{NAME}</span>
        <span className="links">
          <a href={LINKEDIN_URL}>LinkedIn</a>
          <a href={GITHUB_URL}>GitHub</a>
          <a href={`mailto:${EMAIL}`}>Email</a>
        </span>
      </nav>

      <main>
        <header className="hero">
          <div className="portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/portrait.png" alt={NAME} width={1150} height={1300} />
          </div>
          <div className="htext">
            <h1>Hi, I&apos;m {NAME}</h1>
            <p className="lead">
              CTO at <a href={VITALITY_URL}>Vitality+</a>, a corporate
              wellbeing platform. I lead the engineering team and the
              technology behind it.
            </p>
            <p className="intro">
              Vitality+ is used by teams at large European companies. Employees
              get a mobile app that reads their health data; their company gets
              aggregated, anonymised results.
            </p>
          </div>
        </header>

        <section className="resp">
          <h2>What I&apos;m responsible for</h2>
          <ul>
            {RESPONSIBILITIES.map((item, i) => (
              <li key={item.title}>
                <span className="ix">{String(i + 1).padStart(2, "0")}</span>
                <strong>{item.title}</strong>
                {item.text}
              </li>
            ))}
          </ul>
        </section>

        <section className="row">
          <h2>Background</h2>
          <div className="c">
            <p>
              Before Vitality+ I built full-stack products for client
              companies, mentored developers at a bootcamp and taught
              mathematics and programming. I studied mathematics at the
              University of Antioquia, in Colombia. I live in Zurich.
            </p>
          </div>
        </section>

        <section className="row">
          <h2>Contact</h2>
          <div className="c contact">
            <p>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <br />
              <a href={LINKEDIN_URL}>LinkedIn</a> ·{" "}
              <a href={GITHUB_URL}>GitHub</a>
            </p>
          </div>
        </section>

        <section className="row">
          <h2>Short bio</h2>
          <div className="c">
            <p>
              Sergio Arbelaez is the CTO of Vitality+, a corporate wellbeing
              platform used by teams at large European companies. He leads the
              engineering team and is responsible for the whole platform. He
              trained as a mathematician and is based in Zurich, Switzerland.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <span>Zurich, Switzerland</span>
        <span>© 2026 {NAME}</span>
      </footer>
    </div>
  );
}
