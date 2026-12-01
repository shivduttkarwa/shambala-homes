import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/UI/PageHero";
import ModernServicesSlider from "../components/Home/ModernServicesSlider";
import { ProcessSection } from "../components/Services/ProcessSection";
import ServiceTestimonials from "../components/Services/ServiceTestimonials";

const publicUrl = import.meta.env.BASE_URL;

const ServicesPage: React.FC = () => {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const id = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 1200);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <PageHero
        label="Services"
        meta="New homes · Renovations"
        title={["Create something", "timeless."]}
        lede="We craft bespoke architectural solutions that blend human-centred design with sustainable innovation. From concept to completion, every detail is considered to create spaces that inspire and endure."
        image={{
          desktop: `${publicUrl}images/services/hero-background-desktop.webp`,
          mobile: `${publicUrl}images/services/hero-background-mobile.webp`,
          alt: "Shaded Queensland breezeway with spotted-gum screening and native planting",
          caption: "Breezeway · Spotted gum",
        }}
      >
        <Link to="/contact-us#contact-form" className="t-label ed-btn">
          Start a project
          <span aria-hidden="true">→</span>
        </Link>
        <a href="#process" className="t-label ed-link">
          Our process ↓
        </a>
      </PageHero>
      <ModernServicesSlider />
      <ProcessSection />
      <ServiceTestimonials />
    </>
  );
};

export default ServicesPage;
