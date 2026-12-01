import React, { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../lib/useReveal";
import "./HowWeBuild.css";

const publicUrl = import.meta.env.BASE_URL;

interface Stage {
  id: string;
  title: string;
  outcome: string;
  alt: string;
}

const stages: Stage[] = [
  {
    id: "discovery",
    title: "Vision & site discovery",
    outcome: "A shared brief that anchors every design and construction decision.",
    alt: "Architect walking homeowners through plans on their Queensland site",
  },
  {
    id: "concept",
    title: "Concept architecture",
    outcome: "A design direction that balances function, beauty and buildability.",
    alt: "Architect shaping an early home concept with a physical model",
  },
  {
    id: "documentation",
    title: "Planning & documentation",
    outcome: "Permit-ready drawings and a clear scope for your builder.",
    alt: "Architects marking up build-ready drawings beside material samples",
  },
  {
    id: "construction",
    title: "Construction & delivery",
    outcome: "A well-built home that holds true to the design we set out together.",
    alt: "Architect and site supervisor checking craftsmanship during construction",
  },
  {
    id: "aftercare",
    title: "Interiors & aftercare",
    outcome: "A move-in ready home, and a team you can come back to.",
    alt: "Interior architect guiding homeowners through their finished home",
  },
];

const image = (id: string, size: "desktop" | "mobile") =>
  `${publicUrl}images/services/process-${id}-${size}.webp`;

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const HowWeBuild: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} className="ed ed--night hwb" aria-labelledby="hwb-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>03 · How We Build</span>
          <span>Five stages</span>
        </div>

        <div className="ed-intro">
          <h2 id="hwb-title" className="ed-title" data-rv="up">
            A home, built
            <br />
            in five stages.
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              We stay with you from the first walk on site to the day you move
              in, so nothing is lost between the idea and the build.
            </p>
            <Link
              to="/services#process"
              className="t-label ed-link"
              data-rv="up"
              style={delay(0.2)}
            >
              How we work →
            </Link>
          </div>
        </div>
      </div>

      <ol className="hwb-stages">
        {stages.map((stage, i) => (
          <li key={stage.id} className="hwb-stage">
            <Link to="/services#process" className="hwb-card">
              <div className="hwb-media" data-rv="img" style={delay(0.08 * i)}>
                <picture>
                  <source media="(min-width: 1200px)" srcSet={image(stage.id, "desktop")} />
                  <img
                    src={image(stage.id, "mobile")}
                    alt={stage.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="hwb-text" data-rv="up" style={delay(0.08 * i + 0.15)}>
                <span className="t-label ed-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="hwb-name">{stage.title}</h3>
                <p className="hwb-outcome">{stage.outcome}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <div className="ed-foot hwb-foot" data-rv="up">
        <span className="t-label ed-muted">
          New homes and renovations
          <br />
          designed, documented, delivered
        </span>
        <Link to="/contact-us#contact-form" className="t-label ed-btn">
          Start a project
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
};

export default HowWeBuild;
