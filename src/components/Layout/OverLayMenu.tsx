import React, { useEffect } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import "./OverLayMenu.css";

const publicUrl = import.meta.env.BASE_URL || "/";
const getImagePath = (imageName: string) => {
  return publicUrl.endsWith("/")
    ? `${publicUrl}images/${imageName}`
    : `${publicUrl}/images/${imageName}`;
};

const HIDDEN_PATH = "M0 2S175 1 500 1s500 1 500 1V0H0Z";
const CURVED_PATH = "M0 700S100 100 500 100s400 600 1000 700V0H0Z";
const FULL_PATH = "M0 1000S100 1000 500 1000s500 1000 1000 1000V0H0Z";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact-us", label: "Contact" },
];
const SOCIAL = ["Instagram", "Facebook", "YouTube", "X"];
const LEGAL = [
  { to: "/privacy-policy", label: "Privacy" },
  { to: "/terms-and-conditions", label: "Terms" },
  { to: "/cookies-policy", label: "Cookies" },
];
const ARROW = (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PRIMARY_LINKS = ".olm-primary-menu .olm-menu-item>a";
const SECONDARY_BG = ".olm-secondary-menu-bg";
const SECONDARY_ITEMS = [
  ".olm-contact-btn",
  ".olm-email-btn",
  ".olm-menu-item .olm-social-content",
  ".olm-menu-item .olm-footer-content",
];
const MENU_ITEMS = ".olm-primary-menu .olm-modern-menu-item";
const MENU_LINES = ".olm-primary-menu .olm-menu-line";
const LINE_COLOR = "rgba(229, 227, 220, 0.1)";
const LINE_COLOR_HIDDEN = "rgba(229, 227, 220, 0)";
const MOBILE_CTA = ".olm-mobile-cta";
const MOBILE_SOCIAL = ".olm-mobile-social-icon";
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);

const OverlayMenu: React.FC = () => {
  useEffect(() => {
    const overlay = document.querySelector<HTMLElement>(".olm-overlay");
    const path = document.querySelector<SVGPathElement>(".olm-overlay svg path");
    const menu = document.querySelector<HTMLElement>(".olm-menu");
    const hamburger = document.getElementById("hamburger");
    const toggleBtn = document.getElementById("toggle-btn");
    const header = toggleBtn?.closest("header");
    if (!overlay || !path || !menu) return;

    gsap.set(overlay, { opacity: 0 });
    gsap.set(path, { attr: { d: HIDDEN_PATH } });
    gsap.set(menu, { autoAlpha: 0 });
    gsap.set(PRIMARY_LINKS, { top: 0, y: 70, autoAlpha: 0 });
    gsap.set(MENU_ITEMS, { borderBottomColor: LINE_COLOR_HIDDEN });
    gsap.set(MENU_LINES, { scaleX: 0, transformOrigin: "left center", autoAlpha: 0 });
    gsap.set(SECONDARY_BG, { top: 0, opacity: 0, scale: 1.08 });
    gsap.set(SECONDARY_ITEMS, { top: 0, y: 24, autoAlpha: 0 });
    gsap.set(MOBILE_CTA, { y: 24, autoAlpha: 0 });
    gsap.set(MOBILE_SOCIAL, { y: 16, autoAlpha: 0 });

    let current: gsap.core.Timeline | null = null;
    let isOpen = false;
    let lockedScroll = 0;

    const playOpen = () => {
      current?.kill();
      current = gsap
        .timeline()
        .set(overlay, { opacity: 1 })
        .to(path, { attr: { d: CURVED_PATH }, duration: 0.5, ease: "power2.in" })
        .to(path, { attr: { d: FULL_PATH }, duration: 0.6, ease: "power3.out" })
        .to(menu, { autoAlpha: 1, duration: 0.45, ease: "power1.out" }, 0.85)
        .to(
          PRIMARY_LINKS,
          { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.08 },
          0.85,
        )
        .to(
          MENU_LINES,
          { scaleX: 1, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.08 },
          0.85,
        )
        .to(
          MENU_ITEMS,
          { borderBottomColor: LINE_COLOR, duration: 0.8, ease: "power1.out", stagger: 0.08 },
          0.95,
        )
        .to(
          SECONDARY_BG,
          { opacity: 0.15, scale: 1, duration: 1.2, ease: "power2.out" },
          0.85,
        )
        .to(
          SECONDARY_ITEMS,
          { y: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out", stagger: 0.08 },
          1.05,
        )
        .to(
          MOBILE_CTA,
          { y: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out" },
          1.1,
        )
        .to(
          MOBILE_SOCIAL,
          { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out", stagger: 0.06 },
          1.2,
        );
    };

    const playClose = () => {
      current?.kill();
      current = gsap
        .timeline()
        .to(
          MOBILE_SOCIAL,
          {
            y: 12,
            autoAlpha: 0,
            duration: 0.25,
            ease: "power2.in",
            stagger: { each: 0.03, from: "end" },
          },
          0,
        )
        .to(MOBILE_CTA, { y: 16, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 0)
        .to(
          SECONDARY_ITEMS,
          { y: -16, autoAlpha: 0, duration: 0.3, ease: "power2.in", stagger: 0.04 },
          0,
        )
        .to(SECONDARY_BG, { opacity: 0, duration: 0.35, ease: "power1.in" }, 0)
        .to(
          PRIMARY_LINKS,
          {
            y: -50,
            autoAlpha: 0,
            duration: 0.35,
            ease: "power2.in",
            stagger: { each: 0.04, from: "end" },
          },
          0,
        )
        .to(MENU_LINES, { autoAlpha: 0, duration: 0.3, ease: "power1.in" }, 0)
        .to(
          MENU_ITEMS,
          { borderBottomColor: LINE_COLOR_HIDDEN, duration: 0.3, ease: "power1.in" },
          0,
        )
        .to(menu, { autoAlpha: 0, duration: 0.25, ease: "power1.inOut" }, 0.25)
        .to(path, { attr: { d: CURVED_PATH }, duration: 0.4, ease: "power2.in" }, 0.45)
        .to(path, { attr: { d: HIDDEN_PATH }, duration: 0.4, ease: "power2.out" })
        .set(overlay, { opacity: 0 });
    };

    const setMenuOpen = (open: boolean) => {
      if (open === isOpen) return;
      isOpen = open;
      lockedScroll = window.scrollY;
      hamburger?.classList.toggle("active", open);
      toggleBtn?.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      if (open) {
        // The fixed overlay lives inside the transformed header, so a half-hidden header would offset it.
        if (header) {
          gsap.to(header, { y: 0, duration: 0.35, ease: "power3.out", overwrite: "auto" });
        }
        playOpen();
      } else {
        playClose();
      }
    };

    // Block scrolling by input instead of hiding overflow, so the scrollbar never disappears and shifts the layout.
    const preventScroll = (e: Event) => {
      if (isOpen) e.preventDefault();
    };
    const preventScrollKeys = (e: KeyboardEvent) => {
      if (!isOpen || !SCROLL_KEYS.has(e.key)) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, button, [contenteditable]")) return;
      e.preventDefault();
    };
    const holdScroll = () => {
      if (isOpen && window.scrollY !== lockedScroll) {
        window.scrollTo(0, lockedScroll);
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys);
    window.addEventListener("scroll", holdScroll);

    const handleToggle = (e: Event) => {
      e.preventDefault();
      setMenuOpen(!isOpen);
    };

    toggleBtn?.addEventListener("pointerup", handleToggle);

    const menuLinks = [
      ...document.querySelectorAll<HTMLAnchorElement>(".olm-menu-item a"),
      ...document.querySelectorAll<HTMLAnchorElement>(".olm-mobile-cta a"),
      ...document.querySelectorAll<HTMLAnchorElement>(MOBILE_SOCIAL),
    ];

    const handleMenuLinkClick = (e: Event) => {
      const link = e.currentTarget as HTMLAnchorElement;
      const href = link.getAttribute("href") || "";

      if (href.startsWith("mailto:") || href.startsWith("http")) return;

      setMenuOpen(false);

      if (href.startsWith("#")) {
        e.preventDefault();
        const targetSection = document.querySelector(
          href,
        ) as HTMLElement | null;
        if (targetSection) {
          // A smooth-scroll library may expose an instance on window.scroll.
          // Guard on scrollTo being callable: the native Window.scroll is
          // always present but has no scrollTo, so a truthiness check alone
          // would take this branch and throw.
          const scrollInstance = (
            window as unknown as {
              scroll?: { scrollTo?: (target: HTMLElement) => void };
            }
          ).scroll;
          if (typeof scrollInstance?.scrollTo === "function") {
            scrollInstance.scrollTo(targetSection);
          } else {
            targetSection.scrollIntoView({ behavior: "smooth" });
          }
        }
      }
    };

    menuLinks.forEach((link) =>
      link.addEventListener("click", handleMenuLinkClick),
    );

    return () => {
      current?.kill();
      gsap.killTweensOf([
        overlay,
        path,
        menu,
        PRIMARY_LINKS,
        MENU_ITEMS,
        MENU_LINES,
        SECONDARY_BG,
        ...SECONDARY_ITEMS,
        MOBILE_CTA,
        MOBILE_SOCIAL,
      ]);

      toggleBtn?.removeEventListener("pointerup", handleToggle);
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys);
      window.removeEventListener("scroll", holdScroll);
      hamburger?.classList.remove("active");
      toggleBtn?.classList.remove("is-open");
      menuLinks.forEach((link) =>
        link.removeEventListener("click", handleMenuLinkClick),
      );
      document.body.classList.remove("menu-open");
    };
  }, []);

  return (
    <>
      <div id="toggle-btn" className="olm-btn" role="button" tabIndex={0} aria-label="Menu">
        <div className="olm-btn-outline olm-btn-outline-1"></div>
        <div className="olm-btn-outline olm-btn-outline-2"></div>
        <div id="hamburger">
          <span className="line line-1"></span>
          <span className="line line-2"></span>
        </div>
      </div>

      <div className="olm-overlay">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path d="M0 2S175 1 500 1s500 1 500 1V0H0Z"></path>
        </svg>
      </div>

      <div className="olm-menu">
        <div className="olm-primary-menu">
          <div className="olm-menu-container">
            <span className="t-label olm-kicker">Menu</span>
            <nav className="olm-wrapper" aria-label="Main">
              {NAV.map((item, i) => (
                <div key={item.to} className="olm-menu-item olm-modern-menu-item">
                  <div className="olm-menu-line"></div>
                  <Link to={item.to}>
                    <span className="t-label olm-menu-number">{String(i + 1).padStart(2, "0")}</span>
                    <span className="olm-menu-text">{item.label}</span>
                    <span className="olm-menu-arrow">{ARROW}</span>
                  </Link>
                </div>
              ))}
            </nav>

            <div className="olm-mobile-secondary-menu">
              <div className="olm-mobile-cta">
                <Link to="/contact-us#contact-form" className="t-label ed-btn">
                  Start a project
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="olm-mobile-social">
                {SOCIAL.map((name) => (
                  <a key={name} href="/" className="t-label olm-mobile-social-icon">
                    {name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="olm-secondary-menu">
          <div
            className="olm-secondary-menu-bg"
            style={{ backgroundImage: `url(${getImagePath("shared/clifftop-residence-background.webp")})` }}
          ></div>
          <div className="olm-menu-container">
            <div className="olm-menu-item olm-secondary-menu-item">
              <div className="olm-contact-btn">
                <span className="t-label olm-muted">Start a project</span>
                <p className="olm-pitch">Tell us about the block, the brief or the way you want to live.</p>
                <Link to="/contact-us#contact-form" className="t-label ed-btn">
                  Contact us
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="olm-menu-item olm-secondary-menu-item">
              <div className="olm-email-btn">
                <span className="t-label olm-muted">Talk to us</span>
                <a href="tel:0428809166" className="olm-contact-line">0428 809 166</a>
                <a href="mailto:admin@shambalahomes.com.au" className="olm-contact-line olm-contact-line--small">
                  admin@shambalahomes.com.au
                </a>
              </div>
            </div>

            <div className="olm-menu-item olm-social-menu-item">
              <div className="olm-social-content">
                <span className="t-label olm-muted">Follow</span>
                <div className="olm-social-grid">
                  {SOCIAL.map((name) => (
                    <a key={name} href="/" className="olm-social-card">
                      {name} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="olm-menu-item olm-footer-menu-item">
              <div className="olm-footer-content t-label">
                <div className="olm-footer-links">
                  {LEGAL.map((item) => (
                    <Link key={item.to} to={item.to} className="olm-footer-link">
                      {item.label}
                    </Link>
                  ))}
                </div>
                <span className="olm-copyright">© {new Date().getFullYear()} Shambala Homes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OverlayMenu;
