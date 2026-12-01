import React, { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../lib/useReveal";
import "./ServiceTestimonials.css";

const voices = [
  {
    headline: "Absolutely exceptional work",
    quote:
      "shambala completely transformed our home. Every detail was considered, from the natural light flow to the choice of materials. Our space now feels calm, functional, and truly reflects who we are as a family.",
    name: "Sarah & Michael Chen",
    place: "Modern Family Home, Melbourne",
  },
  {
    headline: "Beyond our expectations",
    quote:
      "The team at shambala didn't just design our office space—they understood our brand and created an environment where creativity flows naturally. Our clients are always impressed.",
    name: "James Rodriguez",
    place: "Creative Studio, Sydney",
  },
  {
    headline: "Visionary design meets reality",
    quote:
      "shambala took our vision and brought it to life in ways we never imagined. The attention to detail and innovative solutions made our dream home a reality. Every day feels like a luxury retreat.",
    name: "Emma & David Thompson",
    place: "Luxury Residence, Brisbane",
  },
  {
    headline: "Sustainable elegance",
    quote:
      "We wanted an eco-friendly home without compromising on style. shambala delivered perfectly with sustainable materials and smart design that reduces our environmental footprint while looking absolutely stunning.",
    name: "Lisa Park",
    place: "Eco Home, Perth",
  },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const ServiceTestimonials: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} className="ed ed--stone vox" aria-labelledby="vox-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>03 · Voices</span>
          <span>Client stories</span>
        </div>

        <div className="ed-intro">
          <h2 id="vox-title" className="ed-title" data-rv="up">
            What our clients
            <br />
            say.
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              Real stories from real people who’ve transformed their spaces
              with Shambala’s thoughtful design approach.
            </p>
          </div>
        </div>
      </div>

      <ul className="vox-list">
        {voices.map((voice, i) => (
          <li key={voice.name} className="vox-item" data-rv="up" style={delay(0.08 * (i % 2))}>
            <figure className="vox-figure">
              <span className="t-label ed-muted">{String(i + 1).padStart(2, "0")}</span>
              <blockquote className="vox-quote">
                <p className="vox-headline">“{voice.headline}”</p>
                <p className="vox-text">{voice.quote}</p>
              </blockquote>
              <figcaption className="t-label vox-cite">
                <span>{voice.name}</span>
                <span className="ed-muted">{voice.place}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="ed-foot vox-foot" data-rv="up">
        <span className="t-label ed-muted">Your home could be next</span>
        <Link to="/contact-us#contact-form" className="t-label ed-btn">
          Start a project
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
};

export default ServiceTestimonials;
