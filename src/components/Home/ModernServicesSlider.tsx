import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Parallax, Navigation, Pagination, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/parallax";

import DragBtn from "../Projects/DragBtn";
import { useReveal } from "../../lib/useReveal";
import "./ModernServicesSlider.css";

const publicUrl = import.meta.env.BASE_URL;

interface Service {
  id: string;
  tag: string;
  title: string;
  description: string;
  cta: string;
  alt: string;
}

const services: Service[] = [
  {
    id: "custom-residences",
    tag: "Bespoke home design",
    title: "Custom residences",
    description:
      "Concept-to-detail design tailored to your site, climate and lifestyle, with planning-ready documentation and curated material palettes.",
    cta: "Start your project",
    alt: "Bespoke Queensland residence opening to a landscaped outdoor living area",
  },
  {
    id: "feasibility-yield",
    tag: "Development strategy",
    title: "Feasibility & yield",
    description:
      "Yield studies, staging plans and approvals sequencing that align capital, construction and risk to unlock ROI across multi-dwelling schemes.",
    cta: "Discuss your vision",
    alt: "Australian architects reviewing a landscaped multi-dwelling feasibility model",
  },
  {
    id: "interior-systems",
    tag: "Interior architecture",
    title: "Interior systems",
    description:
      "Joinery, lighting and material systems that translate your brand into daily comfort, with room-by-room kits and tender-ready schedules.",
    cta: "Get in touch",
    alt: "Custom spotted-gum joinery and integrated lighting in a Queensland interior",
  },
  {
    id: "passive-first",
    tag: "Sustainability & systems",
    title: "Passive first",
    description:
      "Solar strategy, smart systems and passive-first envelopes to cut operating costs without compromising comfort or aesthetics.",
    cta: "Request a consultation",
    alt: "Passive-first Queensland home with deep eaves, timber screens and solar panels",
  },
  {
    id: "aftercare-styling",
    tag: "Post-occupancy & styling",
    title: "Aftercare & styling",
    description:
      "Styling, art direction and continuous tuning so your space performs, feels curated and stays aligned to your lifestyle long-term.",
    cta: "Book a call",
    alt: "Interior designer and homeowner refining a completed Australian living room",
  },
];

const image = (id: string, size: "desktop" | "mobile") =>
  `${publicUrl}images/services/${id}-${size}.webp`;
const pad = (n: number) => String(n).padStart(2, "0");
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const ModernServicesSlider: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [dragMode, setDragMode] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useReveal(sectionRef);

  const placeDragBtn = useCallback(() => {
    const el = dragRef.current;
    if (!el) return;
    el.style.left = `${pointerRef.current.x}px`;
    el.style.top = `${pointerRef.current.y}px`;
  }, []);

  useLayoutEffect(() => {
    if (dragMode) placeDragBtn();
  }, [dragMode, placeDragBtn]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !finePointer.matches) return;
      pointerRef.current = { x: e.clientX, y: e.clientY };
      const overControl = !!(e.target as Element).closest("a, button");
      setDragMode(!overControl);
      placeDragBtn();
    };
    const onLeave = () => {
      setDragMode(false);
      setDragging(false);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !(e.target as Element).closest("a, button")) setDragging(true);
    };
    const onUp = () => setDragging(false);

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [placeDragBtn]);

  return (
    <section ref={sectionRef} className="ed svs" aria-labelledby="svs-title">
      <div className="ed-top">
        <div className="ed-axis" aria-hidden="true" />

        <div className="ed-head t-label">
          <span>01 · Services</span>
          <span>Five disciplines</span>
        </div>

        <div className="ed-intro">
          <h2 id="svs-title" className="ed-title" data-rv="up">
            Explore our
            <br />
            services.
          </h2>
          <div className="ed-aside">
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              Tailored residential and development services, from feasibility
              and planning to interiors and aftercare, delivered by
              Shambala’s integrated team.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={stageRef}
        className={`svs-stage${dragMode ? " is-dragmode" : ""}`}
        data-rv="img"
      >
        <Swiper
          modules={[Autoplay, Parallax, Navigation, Pagination, Keyboard]}
          speed={reduced ? 0 : 1400}
          parallax={!reduced}
          autoplay={reduced ? false : { delay: 8000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          navigation={{ nextEl: ".svs-next", prevEl: ".svs-prev" }}
          pagination={{ el: ".svs-progress", type: "progressbar" }}
          keyboard={{ enabled: true, onlyInViewport: true }}
          loop
          className="svs-swiper"
        >
          {services.map((service, i) => (
            <SwiperSlide key={service.id} className="svs-slide">
              <picture className="svs-picture" data-swiper-parallax="35%">
                <source media="(max-width: 767px)" srcSet={image(service.id, "mobile")} />
                <img
                  src={image(service.id, "desktop")}
                  alt={service.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </picture>
              <div className="svs-shade" aria-hidden="true" />
              <div className="svs-panel" data-swiper-parallax="-160" data-swiper-parallax-opacity="0">
                <div className="t-label svs-tag">
                  <span>{pad(i + 1)}</span>
                  <span>{service.tag}</span>
                </div>
                <h3 className="svs-name">{service.title}</h3>
                <p className="svs-desc">{service.description}</p>
                <Link to="/contact-us#contact-form" className="t-label ed-btn svs-cta">
                  {service.cta}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {dragMode && <DragBtn ref={dragRef} dragging={dragging} onMouseDown={() => {}} />}
      </div>

      <div className="svs-controls" data-rv="up">
        <span className="t-label">{pad(1)}</span>
        <div className="svs-progress" />
        <span className="t-label">{pad(services.length)}</span>
        <div className="svs-arrows">
          <button type="button" className="svs-arrow svs-prev" aria-label="Previous service">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M14 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="svs-arrow svs-next" aria-label="Next service">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ModernServicesSlider;
