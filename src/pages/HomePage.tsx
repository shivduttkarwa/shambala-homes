import React from "react";

import { QualityHomes } from "../components/Home";
import StatementSection from "../components/Home/StatementSection";

import CTASection from "../components/Home/CTASection";
import FoundationSection from "../components/Home/FoundationSection";

import ProjectModernSlider from "../components/Projects/ProjectModernSlider";
import HowWeBuild from "../components/Home/HowWeBuild";
import IWantToSection from "@/components/Home/IWantToSection";
import AncientHero from "@/components/Home/AncientHero";

const HomePage: React.FC = () => {
  return (
    <>
      <div id="hero">
        <div className="home-section home-section--hero">
          <AncientHero />
        </div>
      </div>
      <section className="home-section home-section--statement">
        <StatementSection />
      </section>

      <div className="home-section">
        <IWantToSection />
      </div>
      <div className="home-section">
        <HowWeBuild />
      </div>
      <div id="services" className="home-section">
        <FoundationSection />
      </div>

      <section className="home-section home-section--projects">
        <ProjectModernSlider />
      </section>

      <div className="home-section">
        <QualityHomes />
      </div>

      <div id="contact" className="home-section">
        <CTASection />
      </div>
    </>
  );
};

export default HomePage;
