import React, { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../lib/useReveal";
import "./AboutCompanyShowcase.css";

const publicUrl = import.meta.env.BASE_URL;

type Chapter = {
  label: string;
  discipline: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  note: string;
  points: string[];
  cta: { text: string; href: string };
};

const chapters: Chapter[] = [
  {
    label: "The Practice",
    discipline: "Residential architecture",
    image: "practice",
    alt: "Contemporary Queensland home set within a native Australian garden",
    title: "Considered design.",
    description:
      "We design and build homes that feel tailored, livable and enduring. Every brief is shaped with clarity, precision and a genuine understanding of how you want to live.",
    note: "Site-responsive homes shaped by light, flow and long-term livability. Planning, materials and detailing are aligned so every stage of your build feels considered and calm.",
    points: [
      "Design-led from first sketch to final detail",
      "Material palettes that balance warmth and durability",
      "Build support to protect the design intent",
    ],
    cta: { text: "Start a project", href: "/contact-us#contact-form" },
  },
  {
    label: "Our Method",
    discipline: "Design method",
    image: "method",
    alt: "Australian architects developing a residential design around a physical model",
    title: "Clear process.",
    description:
      "We keep the process transparent and collaborative, balancing creative ideas with buildable solutions so every decision feels informed and steady.",
    note: "Your goals become clear spatial strategies, refined concepts and build-ready documentation that keeps decisions simple and confident.",
    points: [
      "Clear milestones and approvals",
      "Practical detailing and builder-ready drawings",
      "Ongoing support through construction",
    ],
    cta: { text: "Book a call", href: "/contact-us#contact-form" },
  },
  {
    label: "Design Ethos",
    discipline: "Design ethos",
    image: "ethos",
    alt: "Queensland living room opening to a shaded native garden",
    title: "Effortless homes.",
    description:
      "We focus on the quiet details, proportion, texture and transitions, so the home feels grounded, warm and easy to live in every day.",
    note: "Human-scaled layouts, generous light and tactile materials that feel warm, quiet and timeless, without sacrificing function.",
    points: [
      "Human-scaled, practical layouts",
      "Natural palettes with long-term durability",
      "Details resolved early to avoid surprises",
    ],
    cta: { text: "See our process", href: "/services#process" },
  },
  {
    label: "Build Support",
    discipline: "Build support",
    image: "build",
    alt: "Architect and site supervisor reviewing plans on a Queensland home build",
    title: "Built right.",
    description:
      "We stay involved through construction, coordinating consultants, resolving details and supporting the builder so the outcome matches the vision.",
    note: "Consultant coordination, tender clarity and site support that protects the design intent from approvals through handover.",
    points: [
      "Tender-ready documentation",
      "Responsive design decisions during build",
      "Final handover support",
    ],
    cta: { text: "Talk to us", href: "/contact-us#contact-form" },
  },
  {
    label: "Aftercare",
    discipline: "Aftercare + styling",
    image: "aftercare",
    alt: "Finished Australian kitchen connected to a landscaped native courtyard",
    title: "Here after move-in.",
    description:
      "After move-in, we are still here to refine, adjust and help your home evolve as your life changes.",
    note: "Final styling, furnishing guidance and post-handover tweaks so your home feels complete and stays aligned as life evolves.",
    points: [
      "Post-handover adjustments",
      "Furniture and styling guidance",
      "Future renovations or add-ons",
    ],
    cta: { text: "Book a styling call", href: "/contact-us#contact-form" },
  },
];

const image = (name: string, size: "desktop" | "mobile") =>
  `${publicUrl}images/about/${name}-${size}.webp`;

const pad = (n: number) => String(n).padStart(2, "0");
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const AboutCompanyShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} className="ed ed--stone abt" aria-labelledby="abt-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>02 · Our Approach</span>
          <span>Five chapters</span>
        </div>

        <div className="ed-intro">
          <h2 id="abt-title" className="ed-title" data-rv="up">
            The Shambala
            <br />
            approach.
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              A clear, design-led way of working, crafted for new builds,
              thoughtful renovations and enduring interiors.
            </p>
          </div>
        </div>
      </div>

      <ol className="abt-list">
        {chapters.map((chapter, i) => (
          <li key={chapter.label} className="abt-ch">
            <div className="t-label abt-ch-head">
              <span>
                {pad(i + 1)} · {chapter.label}
              </span>
              <span className="ed-muted">{chapter.discipline}</span>
            </div>

            <div className="abt-ch-grid">
              <div className="abt-media" data-rv="img">
                <picture>
                  <source media="(max-width: 767px)" srcSet={image(chapter.image, "mobile")} />
                  <img
                    src={image(chapter.image, "desktop")}
                    alt={chapter.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="abt-text" data-rv="up" style={delay(0.15)}>
                <h3 className="abt-name">{chapter.title}</h3>
                <p className="abt-desc">{chapter.description}</p>
                <p className="abt-note">{chapter.note}</p>
                <ul className="abt-points">
                  {chapter.points.map((point, n) => (
                    <li key={point}>
                      <span className="t-label ed-muted">{pad(n + 1)}</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <Link to={chapter.cta.href} className="t-label ed-link abt-cta">
                  {chapter.cta.text} →
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="ed-foot abt-foot" data-rv="up">
        <span className="t-label ed-muted">
          New builds · Renovations
          <br />
          Enduring interiors
        </span>
        <Link to="/contact-us#contact-form" className="t-label ed-btn">
          Start a project
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
};

export default AboutCompanyShowcase;
