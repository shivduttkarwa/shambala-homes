import React, { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useHeroReady } from "../../lib/useHeroReady";
import "./HomeHero.css";

const publicUrl = import.meta.env.BASE_URL;
const lines = ["Architectural vision,", "realised."];

const HomeHero: React.FC = () => {
  const ready = useHeroReady();

  return (
    <section className={`hh${ready ? " is-ready" : ""}`} aria-labelledby="hh-title">
      <div className="hh-media">
        <picture>
          <source media="(max-width: 767px)" srcSet={`${publicUrl}images/home/hero-mobile.webp`} />
          <img
            src={`${publicUrl}images/home/hero-desktop.webp`}
            alt="Contemporary Queensland home among native landscaping at dusk"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div className="hh-shade" aria-hidden="true" />

      <div className="hh-inner">
        <div className="hh-top">
          <h1 id="hh-title" className="hh-title">
            {lines.map((line, i) => (
              <span key={line} className="hh-line">
                <span style={{ "--i": i } as CSSProperties}>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hh-intro">
            Where modern design meets exceptional craftsmanship. New homes and
            renovations made to stand the test of time.
          </p>
          <div className="t-label hh-meta">
            <span>Narangba — Queensland</span>
            <span>New homes · Renovations</span>
          </div>
        </div>

        <div className="hh-bottom">
          <div className="t-label hh-strip">
            <span>Scroll ↓</span>
            <Link to="/contact-us#contact-form" className="t-label ed-btn hh-cta">
              Start a project
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="hh-word">
            <svg viewBox="0 -236 1000 248" role="img" aria-label="Shambala">
              <text x="0" y="0" textLength="1000" lengthAdjust="spacingAndGlyphs">
                Shambala
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
