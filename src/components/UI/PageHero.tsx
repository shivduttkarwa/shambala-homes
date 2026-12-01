import React, { useId, type CSSProperties } from "react";
import { useHeroReady } from "../../lib/useHeroReady";
import "./PageHero.css";

interface PageHeroImage {
  desktop: string;
  mobile: string;
  alt: string;
  caption?: string;
}

interface PageHeroProps {
  label: string;
  meta?: string;
  title: string[];
  lede?: string;
  image?: PageHeroImage;
  children?: React.ReactNode;
}

const PageHero: React.FC<PageHeroProps> = ({ label, meta, title, lede, image, children }) => {
  const ready = useHeroReady();
  const titleId = useId();

  return (
    <section
      className={`ed ed--night phero${image ? "" : " phero--plain"}${ready ? " is-ready" : ""}`}
      aria-labelledby={titleId}
    >
      <div className="ed-head t-label phero-head">
        <span>Shambala Homes / {label}</span>
        {meta && <span>{meta}</span>}
      </div>

      <div className="phero-body">
        <h1 id={titleId} className="phero-title">
          {title.map((line, i) => (
            <span key={line} className="phero-line">
              <span style={{ "--i": i } as CSSProperties}>{line}</span>
            </span>
          ))}
        </h1>

        {(lede || children) && (
          <div className="phero-aside">
            {lede && <p className="ed-lede phero-lede">{lede}</p>}
            {children && <div className="phero-actions">{children}</div>}
          </div>
        )}
      </div>

      {image && (
        <figure className="phero-media">
          <picture>
            <source media="(max-width: 767px)" srcSet={image.mobile} />
            <img src={image.desktop} alt={image.alt} fetchPriority="high" decoding="async" />
          </picture>
          {image.caption && <figcaption className="t-label ed-chip">{image.caption}</figcaption>}
        </figure>
      )}
    </section>
  );
};

export default PageHero;
