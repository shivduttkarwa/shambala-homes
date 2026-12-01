import React, { useEffect } from "react";

import AboutCompanyShowcase from "../components/About/AboutCompanyShowcase";
import Philosophy from "../components/About/Philosophy";
import PageHero from "../components/UI/PageHero";

const publicUrl = import.meta.env.BASE_URL;

const About: React.FC = () => {
  useEffect(() => {
    // Handle scroll to hash after animations
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (hash) {
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 1200);
      }
    };

    scrollToHash();
  }, []);

  return (
    <>
      <div id="about-hero">
        <PageHero
          label="About"
          meta="Narangba, QLD"
          title={["Crafting dreams", "into reality."]}
          lede="We transform visions into exceptional living spaces where modern design meets timeless craftsmanship. Every home we create is a testament to quality, innovation and dedication."
          image={{
            desktop: `${publicUrl}images/about/hero-desktop.webp`,
            mobile: `${publicUrl}images/about/hero-mobile.webp`,
            alt: "Contemporary Queensland home framed by native Australian landscape at dusk",
            caption: "Queensland · Native landscape",
          }}
        />
      </div>

      <div id="philosophy">
        <Philosophy />
      </div>

      <div id="approach">
        <AboutCompanyShowcase />
      </div>
    </>
  );
};

export default About;
