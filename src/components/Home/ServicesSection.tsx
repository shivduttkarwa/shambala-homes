import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ServicesSection.css";
import AestheticButton from "../UI/AestheticButton";
import TiltTextGsap from "../UI/TiltTextGsap";
import { initGsapSwitchAnimations } from "../../lib/gsapSwitchAnimations";

const publicUrl = import.meta.env.BASE_URL;

gsap.registerPlugin(ScrollTrigger);

interface ServiceCard {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  alt: string;
  ctaText?: string;
  ctaLink?: string;
}

interface ServicesSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  services?: ServiceCard[];
}

const defaultServices: ServiceCard[] = [
  {
    id: "1",
    title: "Sustainable Vision",
    description:
      "We believe in building for generations, not just years. Every project honors the environment through eco-conscious materials, energy-efficient design, and practices that minimize our footprint while maximizing your home's harmony with nature.",
    imageSrc: `${publicUrl}images/home/foundation-sustainable.webp`,
    alt: "Sustainable building philosophy",
    ctaText: "Our Approach",
    ctaLink: "/about#approach",
  },
  {
    id: "2",
    title: "Timeless Craftsmanship",
    description:
      "Quality isn't rushed—it's refined. Our master craftsmen blend time-honored techniques with modern innovation, ensuring every detail stands as a testament to precision, durability, and enduring beauty that transcends fleeting trends.",
    imageSrc: `${publicUrl}images/home/foundation-craftsmanship.webp`,
    alt: "Quality craftsmanship",
    ctaText: "Our Philosophy",
    ctaLink: "/about#philosophy",
  },
  {
    id: "3",
    title: "Human-Centered Design",
    description:
      "Spaces shape lives. We listen deeply to understand how you live, work, and dream—then craft environments that elevate your daily experience, nurture well-being, and grow beautifully with your evolving story.",
    imageSrc: `${publicUrl}images/home/foundation-human-design.webp`,
    alt: "Human-centered design philosophy",
    ctaText: "Our Process",
    ctaLink: "/services#process",
  },
  {
    id: "4",
    title: "Integrity & Trust",
    description:
      "Your vision deserves unwavering commitment. We build relationships on transparency, honest communication, and meticulous attention to your needs—because the foundation of every great project is trust earned through consistent excellence.",
    imageSrc: `${publicUrl}images/home/foundation-integrity.webp`,
    alt: "Trust and integrity",
    ctaText: "Know Us Better",
    ctaLink: "/about",
  },
];

const ServicesSection: React.FC<ServicesSectionProps> = ({
  title = "Our Foundation",
  subtitle = "Built to Last",
  description = "At Shambala, we don't just construct buildings—we cultivate lasting legacies. Our philosophy is rooted in four unwavering pillars: respect for the environment, reverence for craftsmanship, dedication to human experience, and an unshakeable commitment to integrity.",
  ctaText = "Get to Know Us",
  ctaLink = "/about",
  services = defaultServices,
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".hss-card");
      gsap.set(cards, { autoAlpha: 0, y: 48 });

      ScrollTrigger.batch(cards, {
        start: "top 88%",
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            overwrite: true,
          }),
        onLeaveBack: (batch) =>
          gsap.to(batch, {
            autoAlpha: 0,
            y: 48,
            duration: 0.5,
            ease: "power2.in",
            overwrite: true,
          }),
      });
    }, section);

    const cleanupSwitch = initGsapSwitchAnimations(section);

    return () => {
      ctx.revert();
      cleanupSwitch();
    };
  }, []);

  return (
    <section className="hss" ref={sectionRef}>
      <div className="hss-inner">
        <div className="hss-header">
          <div className="hss-heading">
            <span className="hss-eyebrow" data-gsap="fade-up">
              {title}
            </span>
            <TiltTextGsap startTrigger="top 85%">{subtitle}</TiltTextGsap>
          </div>

          <div className="hss-intro">
            <p className="hss-description" data-gsap="fade-up">
              {description}
            </p>
            <div className="hss-cta" data-gsap="btn-clip-bottom">
              <AestheticButton className="essence-cta-btn" href={ctaLink}>
                {ctaText}
              </AestheticButton>
            </div>
          </div>
        </div>

        <div className="hss-grid">
          {services.map((service, index) => (
            <Link
              key={service.id}
              to={service.ctaLink || "#"}
              className="hss-card"
            >
              <div className="hss-card-media">
                <img
                  src={service.imageSrc}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="hss-card-body">
                <span className="hss-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="hss-card-title">{service.title}</h3>
                <p className="hss-card-text">{service.description}</p>
                <span className="hss-card-link">
                  {service.ctaText || "Read More"}
                  <span className="hss-card-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
