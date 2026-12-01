import React, { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../lib/useReveal";
import "./IWantToSection.css";

const publicUrl = import.meta.env.BASE_URL;

interface JourneyOption {
  id: string;
  title: string;
  copy: string;
  meta: string;
  image: string;
}

const options: JourneyOption[] = [
  {
    id: "build",
    title: "Build new.",
    copy: "Start fresh with a custom-designed home, shaped around your block, your climate and the way you want to live.",
    meta: "Custom floor plans · Energy efficient",
    image: `${publicUrl}images/home/project-create-mobile.webp`,
  },
  {
    id: "upgrade",
    title: "Upgrade.",
    copy: "Elevate the home you already love. Renovations and additions that add comfort, light and lasting value.",
    meta: "Kitchens · Bathrooms · Additions",
    image: `${publicUrl}images/home/project-refine-mobile.webp`,
  },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const IWantToSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} className="ed iwt" aria-labelledby="iwt-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>02 · Your Journey</span>
          <span>Two ways in</span>
        </div>

        <div className="ed-intro">
          <h2 id="iwt-title" className="ed-title" data-rv="up">
            I want to<span className="iwt-dots">…</span>
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              Every Shambala home starts with a single decision. Tell us where
              you are starting from, and we will take it from there.
            </p>
          </div>
        </div>
      </div>

      <ol className="iwt-list">
        {options.map((option, i) => (
          <li
            key={option.id}
            className="iwt-row"
            data-rv="up"
            style={delay(0.1 * i)}
          >
            <Link to="/contact-us#contact-form" className="iwt-link">
              <span className="t-label ed-muted iwt-index">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="iwt-name">
                <span>{option.title}</span>
                <span className="iwt-pill" aria-hidden="true">
                  <img src={option.image} alt="" loading="lazy" decoding="async" />
                </span>
              </h3>

              <span className="iwt-body">
                <span className="iwt-copy">{option.copy}</span>
                <span className="t-label ed-muted">{option.meta}</span>
              </span>

              <span className="iwt-arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2 8h11M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="ed-foot iwt-foot t-label" data-rv="up">
        <span className="ed-muted">Not sure yet? We will help you decide.</span>
        <Link to="/contact-us#contact-form" className="ed-link">
          Get in touch →
        </Link>
      </div>
    </section>
  );
};

export default IWantToSection;
