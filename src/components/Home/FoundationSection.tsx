import React, { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../lib/useReveal";
import "./FoundationSection.css";

const publicUrl = import.meta.env.BASE_URL;

interface Pillar {
  id: string;
  title: string;
  description: string;
  alt: string;
  cta: string;
  href: string;
}

const pillars: Pillar[] = [
  {
    id: "sustainable",
    title: "Sustainable vision",
    description:
      "We build for generations, not just years. Eco-conscious materials, energy-efficient design and careful practice keep our footprint small and your home in harmony with nature.",
    alt: "Low, timber-framed home settled into a native garden",
    cta: "Our approach",
    href: "/about#approach",
  },
  {
    id: "craftsmanship",
    title: "Timeless craftsmanship",
    description:
      "Quality is not rushed, it is refined. Time-honoured techniques meet modern methods so every detail is precise, durable and beautiful long after trends have passed.",
    alt: "Hands fitting a timber joint",
    cta: "Our philosophy",
    href: "/about#philosophy",
  },
  {
    id: "human-design",
    title: "Human-centred design",
    description:
      "Spaces shape lives. We listen to how you live, work and rest, then design rooms that lift your everyday and grow with your story.",
    alt: "Light-filled living space opening to a garden",
    cta: "Our process",
    href: "/services#process",
  },
  {
    id: "integrity",
    title: "Integrity & trust",
    description:
      "Your vision deserves commitment. Transparency, honest communication and close attention to your needs are the foundation every project stands on.",
    alt: "Designer reviewing plans on site",
    cta: "Know us better",
    href: "/about",
  },
];

const image = (id: string) => `${publicUrl}images/home/foundation-${id}.webp`;
const pad = (n: number) => String(n).padStart(2, "0");
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const FoundationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useReveal(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = Array.from(section.querySelectorAll<HTMLElement>("[data-pillar]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.pillar));
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="ed fnd" aria-labelledby="fnd-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>04 · Our Foundation</span>
          <span>Four pillars</span>
        </div>

        <div className="ed-intro">
          <h2 id="fnd-title" className="ed-title" data-rv="up">
            Built to last.
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              We don’t just construct buildings, we cultivate lasting legacies.
              Everything we do stands on four pillars.
            </p>
            <Link
              to="/about"
              className="t-label ed-link"
              data-rv="up"
              style={delay(0.2)}
            >
              Get to know us →
            </Link>
          </div>
        </div>
      </div>

      <div className="fnd-body">
        <div className="fnd-frame" aria-hidden="true">
          {pillars.map((pillar, i) => (
            <img
              key={pillar.id}
              className={`fnd-frame-img${i === active ? " is-active" : ""}`}
              src={image(pillar.id)}
              alt=""
              loading="lazy"
              decoding="async"
            />
          ))}
          <span className="t-label fnd-count">
            {pad(active + 1)} / {pad(pillars.length)}
          </span>
        </div>

        <ol className="fnd-list">
          {pillars.map((pillar, i) => (
            <li
              key={pillar.id}
              className={`fnd-pillar${i === active ? " is-active" : ""}`}
              data-pillar={i}
            >
              <div className="fnd-media" data-rv="img">
                <img
                  src={image(pillar.id)}
                  alt={pillar.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="fnd-copy" data-rv="up">
                <span className="t-label ed-muted">{pad(i + 1)}</span>
                <h3 className="fnd-name">{pillar.title}</h3>
                <p className="fnd-desc">{pillar.description}</p>
                <Link to={pillar.href} className="t-label ed-link">
                  {pillar.cta} →
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default FoundationSection;
