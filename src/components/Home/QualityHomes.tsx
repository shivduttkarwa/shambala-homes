import React, { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../lib/useReveal";
import "./QualityHomes.css";

const publicUrl = import.meta.env.BASE_URL;

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const QualityHomes: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} className="ed ed--stone qh" aria-labelledby="qh-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>05 · Why Shambala</span>
          <span>Our promise</span>
        </div>

        <div className="ed-intro">
          <h2 id="qh-title" className="ed-title" data-rv="up">
            Homes built
            <br />
            with intention.
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              A home is more than walls and windows. It is where life happens,
              memories are made and dreams take shape. Here is what we promise
              along the way.
            </p>
          </div>
        </div>
      </div>

      <div className="qh-bento">
        <figure className="qh-tile qh-tile--image" data-rv="up">
          <div className="qh-photo">
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={`${publicUrl}images/home/quality-mobile.webp`}
              />
              <img
                src={`${publicUrl}images/home/quality-desktop.webp`}
                alt="Detailed Australian hardwood kitchen opening to a native garden"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <figcaption className="t-label qh-chip">
            Hardwood kitchen · Native garden
          </figcaption>
        </figure>

        <article className="qh-tile qh-tile--design" data-rv="up" style={delay(0.08)}>
          <div className="qh-tile-top">
            <span className="t-label ed-muted">01</span>
            <svg className="qh-plan" viewBox="0 0 120 80" fill="none" aria-hidden="true">
              <path pathLength="1" d="M4 4H116V76H4Z" />
              <path pathLength="1" d="M4 42H50V4" />
              <path pathLength="1" d="M50 56V76M50 56H84V76" />
              <path pathLength="1" d="M84 4V30H116" />
              <path pathLength="1" d="M62 42a12 12 0 0 1 12-12" />
            </svg>
          </div>
          <h3 className="qh-name">Thoughtful design</h3>
          <p className="qh-text">Every space crafted with purpose and beauty in mind.</p>
        </article>

        <article className="qh-tile qh-tile--quality" data-rv="up" style={delay(0.16)}>
          <div className="qh-tile-top">
            <span className="t-label">02</span>
            <span className="qh-swatches" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
          </div>
          <h3 className="qh-name">Quality assured</h3>
          <p className="qh-text">Premium materials and meticulous craftsmanship.</p>
        </article>

        <article className="qh-tile qh-tile--time" data-rv="up" style={delay(0.24)}>
          <div className="qh-time-copy">
            <span className="t-label ed-muted">03</span>
            <h3 className="qh-name">Timely delivery</h3>
            <p className="qh-text">Your home, delivered when promised.</p>
          </div>
          <div className="qh-track" aria-hidden="true">
            <div className="qh-track-line">
              <span className="qh-track-fill" />
              {[0, 1, 2, 3, 4].map((n) => (
                <span key={n} className="qh-track-dot" style={delay(0.6 + n * 0.28)} />
              ))}
            </div>
            <div className="t-label ed-muted qh-track-labels">
              <span>Discovery</span>
              <span>Handover</span>
            </div>
          </div>
        </article>

        <article className="qh-tile qh-tile--care" data-rv="up" style={delay(0.32)}>
          <div className="qh-tile-top">
            <span className="t-label ed-muted">04</span>
            <span className="qh-faces" aria-hidden="true">
              <img src={`${publicUrl}images/services/process-discovery-mobile.webp`} alt="" loading="lazy" decoding="async" />
              <img src={`${publicUrl}images/services/process-aftercare-mobile.webp`} alt="" loading="lazy" decoding="async" />
              <span className="t-label">+ You</span>
            </span>
          </div>
          <h3 className="qh-name">Personal touch</h3>
          <p className="qh-text">Dedicated support through every step of your journey.</p>
        </article>

        <Link to="/services" className="qh-tile qh-tile--cta" data-rv="up" style={delay(0.4)}>
          <span className="t-label">Explore</span>
          <span className="qh-cta-row">
            <span className="qh-cta-title">See everything we do</span>
            <span className="qh-cta-arrow" aria-hidden="true">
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
          </span>
        </Link>
      </div>
    </section>
  );
};

export default QualityHomes;
