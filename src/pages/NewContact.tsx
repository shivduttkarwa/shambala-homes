import React from "react";
import ContactUsPage from "../components/Contact/ContactUsPage";
import PageHero from "../components/UI/PageHero";

const publicUrl = import.meta.env.BASE_URL;

const NewContact: React.FC = () => {
  return (
    <>
      <PageHero
        label="Contact"
        meta="Reply within 24–48 hours"
        title={["Let’s connect."]}
        lede="New home, refined upgrade, or a property that needs a quieter kind of drama. Tell us where you are, and we will help you plan what comes next."
        image={{
          desktop: `${publicUrl}images/contact/hero-desktop.webp`,
          mobile: `${publicUrl}images/contact/hero-mobile.webp`,
          alt: "Calm Queensland living space opening to the garden",
        }}
      >
        <a href="#contact-form" className="t-label ed-btn">
          Start your project
          <span aria-hidden="true">→</span>
        </a>
        <a href="mailto:admin@shambalahomes.com.au" className="t-label ed-link">
          Email our team
        </a>
      </PageHero>
      <ContactUsPage />
    </>
  );
};

export default NewContact;
