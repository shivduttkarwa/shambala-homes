import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/UI/PageHero';
import LegalDocument from '../components/Legal/LegalDocument';
import './LegalPages.css';

const PrivacyPolicy: React.FC = () => {
  const publicUrl = import.meta.env.BASE_URL;
  const heroDesktop = `${publicUrl}images/legal/privacy-hero-v2-desktop.webp`;
  const heroMobile = `${publicUrl}images/legal/privacy-hero-v2-mobile.webp`;

  return (
    <div className="legal-page">
      <PageHero
        label="Legal"
        meta="Last updated 4 February 2026"
        title={["Privacy policy."]}
        lede="How we collect, use and safeguard your information when you visit our website or engage our services."
        image={{ desktop: heroDesktop, mobile: heroMobile, alt: "" }}
      />
      <LegalDocument>
        <section className="legal-section">
          <h2>Introduction</h2>
          <p>
            At shambala, we respect your privacy and are committed to protecting your personal data. 
            This privacy policy explains how we collect, use, and safeguard your information when 
            you visit our website or engage our services.
          </p>
        </section>

        <section className="legal-section">
          <h2>Information We Collect</h2>
          
          <h3>Personal Information</h3>
          <p>We may collect the following personal information:</p>
          <ul>
            <li>Name and contact information (email, phone number, address)</li>
            <li>Project details and requirements</li>
            <li>Communication preferences</li>
            <li>Payment and billing information</li>
          </ul>

          <h3>Technical Information</h3>
          <p>We automatically collect certain technical information, including:</p>
          <ul>
            <li>IP address and browser information</li>
            <li>Website usage patterns and analytics</li>
            <li>Cookies and similar tracking technologies</li>
            <li>Device and operating system information</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>How We Use Your Information</h2>
          <p>We use your information for the following purposes:</p>
          <ul>
            <li>Providing and improving our design services</li>
            <li>Communicating about projects and updates</li>
            <li>Processing payments and managing accounts</li>
            <li>Sending relevant marketing communications (with consent)</li>
            <li>Analyzing website performance and user experience</li>
            <li>Complying with legal obligations</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Information Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. 
            We may share information only in the following circumstances:
          </p>
          <ul>
            <li>With trusted service providers who assist in our operations</li>
            <li>When required by law or legal process</li>
            <li>To protect our rights, property, or safety</li>
            <li>With your explicit consent</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal information against 
            unauthorized access, alteration, disclosure, or destruction. However, no method of 
            transmission over the internet is 100% secure.
          </p>
        </section>

        <section className="legal-section">
          <h2>Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access and review your personal information</li>
            <li>Request corrections to inaccurate data</li>
            <li>Request deletion of your personal information</li>
            <li>Opt-out of marketing communications</li>
            <li>Object to certain processing activities</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Cookies Policy</h2>
          <p>
            The current website does not intentionally set first-party analytics
            or advertising cookies. Our Contact page contains an embedded Google
            Map, which may use third-party cookies when it loads. Read our{" "}
            <Link to="/cookies-policy">Cookies Policy</Link> for details and
            information about your choices.
          </p>
        </section>

        <section className="legal-section">
          <h2>Updates to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of 
            any material changes by posting the new policy on our website and updating 
            the "last updated" date.
          </p>
        </section>

        <section className="legal-section">
          <h2>Contact Us</h2>
          <p>
            If you have any questions about this privacy policy or our data practices, 
            please contact us:
          </p>
          <div className="contact-info">
            <p>Email: <a href="mailto:admin@shambalahomes.com.au">admin@shambalahomes.com.au</a></p>
            <p>Phone: <a href="tel:0428809166">0428 809 166</a></p>
            <p>Address: Narangba 4504</p>
          </div>
        </section>
      </LegalDocument>
    </div>
  );
};

export default PrivacyPolicy;
