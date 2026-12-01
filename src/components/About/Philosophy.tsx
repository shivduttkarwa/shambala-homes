import React, { useRef, type CSSProperties } from "react";
import { useReveal } from "../../lib/useReveal";
import "./Philosophy.css";

type Principle = {
  title: string;
  body: string;
};

const PRINCIPLES: Principle[] = [
  {
    title: "Human-scaled planning",
    body: "Rooms proportioned around how you actually move, gather and rest, not around a floor-plan template.",
  },
  {
    title: "Natural light first",
    body: "Orientation, openings and shade are resolved before anything else. Everything downstream is easier for it.",
  },
  {
    title: "Materials that age well",
    body: "Warm, durable surfaces chosen because they improve with time rather than merely survive it.",
  },
  {
    title: "Detailed early, built once",
    body: "Junctions and finishes resolved on paper, so the build protects the design intent instead of negotiating it.",
  },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const Philosophy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} className="ed phl" aria-labelledby="phl-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>01 · Philosophy</span>
          <span>Four principles</span>
        </div>

        <div className="ed-intro">
          <h2 id="phl-title" className="ed-title" data-rv="up">
            Quietly bold,
            <br />
            built for life.
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              We believe architecture should feel effortless: calm light,
              intuitive flow and materials that age beautifully. Every decision
              is guided by real life, how you move, gather and rest.
            </p>
          </div>
        </div>
      </div>

      <figure className="phl-quote" data-rv="up">
        <blockquote>
          <p>
            “Design is the quiet craft of making daily life feel clear,
            generous and grounded.”
          </p>
        </blockquote>
        <figcaption className="t-label ed-muted">
          Shambala Homes — Architecture &amp; Build
        </figcaption>
      </figure>

      <ol className="phl-list">
        {PRINCIPLES.map((principle, i) => (
          <li
            key={principle.title}
            className="phl-item"
            data-rv="up"
            style={delay(0.08 * i)}
          >
            <span className="t-label ed-muted">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="phl-name">{principle.title}</h3>
            <p className="phl-text">{principle.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Philosophy;
