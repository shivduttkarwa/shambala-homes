import React, { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../lib/useReveal";
import "./CTASection.css";

const publicUrl = import.meta.env.BASE_URL;
const PHONE_DISPLAY = "0428 809 166";
const PHONE_TEL = "0428809166";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const CTASection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} className="ed ed--night ct" aria-labelledby="ct-title">
      <div className="ct-media" data-rv="img">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet={`${publicUrl}images/about/practice-mobile.webp`}
          />
          <img
            src={`${publicUrl}images/about/practice-desktop.webp`}
            alt="Timber-lined entry and stone path at dusk"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <div className="ct-shade" aria-hidden="true" />

      <div className="ct-inner">
        <div className="ed-head t-label">
          <span>06 · Contact</span>
          <span>Narangba, QLD</span>
        </div>

        <div className="ct-body">
          <h2 id="ct-title" className="ct-title" data-rv="up">
            Let’s build
            <br />
            what comes next.
          </h2>
          <div className="ct-aside">
            <p className="ct-lede" data-rv="up" style={delay(0.12)}>
              Tell us about the block, the brief or simply the feeling you are
              after. Every Shambala home begins with a first conversation.
            </p>
            <div className="ct-actions" data-rv="up" style={delay(0.2)}>
              <Link to="/contact-us#contact-form" className="t-label ed-btn">
                Start your project
                <span aria-hidden="true">→</span>
              </Link>
              <a href={`tel:${PHONE_TEL}`} className="t-label ed-link">
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
