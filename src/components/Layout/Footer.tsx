import React, { useRef } from "react";
import { Link } from "react-router-dom";
import HomeLogo from "../UI/HomeLogo";
import { useReveal } from "../../lib/useReveal";
import "./Footer.css";

const ADDRESS = "Narangba QLD 4504";
const PHONE = "0428 809 166";
const EMAIL = "admin@shambalahomes.com.au";

const explore = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact-us", label: "Contact" },
];

const social = ["Instagram", "Facebook", "YouTube", "X"];

const legal = [
  { to: "/privacy-policy", label: "Privacy" },
  { to: "/terms-and-conditions", label: "Terms" },
  { to: "/cookies-policy", label: "Cookies" },
];

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  useReveal(footerRef);

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer ref={footerRef} className="ed ed--night ftr">
      <div className="ed-head t-label">
        <span>Shambala Homes</span>
        <button type="button" className="t-label ftr-top" onClick={toTop}>
          Back to top ↑
        </button>
      </div>

      <div className="ftr-grid">
        <div className="ftr-brand">
          <Link to="/" className="ftr-logo" aria-label="Shambala Homes, home">
            <HomeLogo ariaLabel="Shambala Homes" />
          </Link>
          <p className="ftr-about">
            Architectural homes that blend vision with craftsmanship, shaped
            for the way you live.
          </p>
        </div>

        <nav className="ftr-col" aria-label="Explore">
          <span className="t-label ed-muted">Explore</span>
          <ul>
            {explore.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="ftr-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ftr-col">
          <span className="t-label ed-muted">Get in touch</span>
          <ul>
            <li>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="ftr-link">
                {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="ftr-link ftr-link--small">
                {EMAIL}
              </a>
            </li>
            <li className="ftr-plain">{ADDRESS}</li>
          </ul>
        </div>

        <div className="ftr-col">
          <span className="t-label ed-muted">Follow</span>
          <ul>
            {social.map((name) => (
              <li key={name}>
                <a href="/" className="ftr-link">
                  {name} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="t-label ftr-base">
        <span>© {new Date().getFullYear()} Shambala Homes</span>
        <nav className="ftr-legal" aria-label="Legal">
          {legal.map((item) => (
            <Link key={item.to} to={item.to} className="ftr-legal-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="ftr-word" data-rv="word">
        <svg viewBox="0 -236 1000 248" role="img" aria-label="Shambala">
          <text x="0" y="0" textLength="1000" lengthAdjust="spacingAndGlyphs">
            Shambala
          </text>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
