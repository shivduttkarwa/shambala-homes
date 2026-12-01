import { useEffect, useRef, useState, type CSSProperties, type FC } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../../lib/useReveal";
import "./ProcessSection.css";

type ProcessStep = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  outcome: string;
  imageAlt: string;
};

const publicUrl = import.meta.env.BASE_URL;

const processSteps: ProcessStep[] = [
  {
    id: "discovery",
    number: "01",
    title: "Vision & site discovery",
    subtitle: "Listening to your home goals and the land",
    description:
      "As a new studio, we take the time to learn how you want to live, how your family moves through space, and what the site can offer. We review budget, timelines, and any renovation constraints to create a brief we can build on with confidence.",
    outcome:
      "A shared project brief that anchors every design and construction decision.",
    imageAlt: "Architect listening to homeowners during discovery on their Queensland site",
  },
  {
    id: "concept",
    number: "02",
    title: "Concept architecture",
    subtitle: "Shaping the design language",
    description:
      "We explore massing, layout, and light to propose a design direction that works for both new builds and renovations. You will see spatial options, material intent, and early 3D views to help you feel the home before it exists.",
    outcome:
      "A concept package that balances function, beauty, and buildability.",
    imageAlt: "Architect shaping an early Queensland home concept with a physical model",
  },
  {
    id: "documentation",
    number: "03",
    title: "Planning & documentation",
    subtitle: "Approvals and build-ready details",
    description:
      "We refine the architecture, coordinate engineering, and prepare the drawings needed for permits and pricing. Every detail is specified to reduce surprises and keep the build moving smoothly.",
    outcome: "Permit-ready documentation and a clear scope for your builder.",
    imageAlt: "Architect and engineer coordinating build-ready residential documentation",
  },
  {
    id: "construction",
    number: "04",
    title: "Construction & delivery",
    subtitle: "Crafted new builds and renovations",
    description:
      "We stay involved through construction, collaborating with your builder and trades to protect the design intent. From site checks to finish coordination, we help ensure quality at every stage.",
    outcome:
      "A well-built home that reflects the architecture we set out to deliver.",
    imageAlt: "Architect and site supervisor checking craftsmanship during construction",
  },
  {
    id: "aftercare",
    number: "05",
    title: "Interiors & aftercare",
    subtitle: "Living-ready finishes and ongoing support",
    description:
      "From joinery, lighting, and fixtures to final styling, we bring the interior story together so it feels cohesive and calm. We also offer post-handover support for tweaks, future phases, or renovations.",
    outcome:
      "A move-in ready home with a team you can return to as needs evolve.",
    imageAlt: "Interior architect guiding homeowners through a completed Queensland home",
  },
];

const image = (id: string, size: "desktop" | "mobile") =>
  `${publicUrl}images/services/process-${id}-${size}.webp`;

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export const ProcessSection: FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useReveal(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = Array.from(section.querySelectorAll<HTMLElement>("[data-step]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.step));
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="process" className="ed ed--night prc" aria-labelledby="prc-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>02 · Process</span>
          <span>Five stages</span>
        </div>

        <div className="ed-intro">
          <h2 id="prc-title" className="ed-title" data-rv="up">
            Explore our
            <br />
            process.
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              Five stages, each with a clear outcome, take your home from the
              first conversation to the day you move in.
            </p>
            <Link
              to="/contact-us#contact-form"
              className="t-label ed-link"
              data-rv="up"
              style={delay(0.2)}
            >
              Start a project →
            </Link>
          </div>
        </div>
      </div>

      <div className="prc-body">
        <nav className="prc-index" aria-label="Process stages">
          <span className="prc-meter" aria-hidden="true">
            <span style={{ transform: `scaleY(${(active + 1) / processSteps.length})` }} />
          </span>
          <ol>
            {processSteps.map((step, i) => (
              <li key={step.id}>
                <a
                  href={`#prc-${step.id}`}
                  className={`prc-index-link${i === active ? " is-active" : ""}`}
                  aria-current={i === active ? "step" : undefined}
                >
                  <span className="t-label">{step.number}</span>
                  <span className="prc-index-name">{step.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ol className="prc-steps">
          {processSteps.map((step, i) => (
            <li key={step.id} id={`prc-${step.id}`} className="prc-step" data-step={i}>
              <div className="prc-media" data-rv="img">
                <picture>
                  <source media="(min-width: 768px)" srcSet={image(step.id, "desktop")} />
                  <img
                    src={image(step.id, "mobile")}
                    alt={step.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="prc-text" data-rv="up">
                <div className="t-label prc-kicker">
                  <span>{step.number}</span>
                  <span>{step.subtitle}</span>
                </div>
                <h3 className="prc-name">{step.title}</h3>
                <div className="prc-cols">
                  <p className="prc-desc">{step.description}</p>
                  <div className="prc-outcome">
                    <span className="t-label ed-muted">Outcome</span>
                    <p>{step.outcome}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
