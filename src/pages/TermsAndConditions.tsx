import React from 'react';
import PageHero from '../components/UI/PageHero';
import LegalDocument from '../components/Legal/LegalDocument';
import './LegalPages.css';

const TermsAndConditions: React.FC = () => {
  const publicUrl = import.meta.env.BASE_URL;
  const heroDesktop = `${publicUrl}images/legal/terms-hero-v2-desktop.webp`;
  const heroMobile = `${publicUrl}images/legal/terms-hero-v2-mobile.webp`;

  return (
    <div className="legal-page">
      <PageHero
        label="Legal"
        meta="Last updated 4 February 2026"
        title={["Terms & conditions."]}
        lede="The terms that apply when you use our website or engage our services."
        image={{ desktop: heroDesktop, mobile: heroMobile, alt: "" }}
      />
      <LegalDocument>
        <section className="legal-section">
          <h2>Acceptance of Terms</h2>
          <p>
            By accessing and using shambala's services, you agree to be bound by these Terms and 
            Conditions. If you do not agree to these terms, please do not use our services.
          </p>
        </section>

        <section className="legal-section">
          <h2>Services</h2>
          <p>
            shambala provides architectural design, interior design, and related consulting services. 
            Specific service details, timelines, and deliverables will be outlined in individual 
            project agreements.
          </p>
        </section>

        <section className="legal-section">
          <h2>Project Process</h2>
          
          <h3>Initial Consultation</h3>
          <ul>
            <li>Free initial consultation to discuss project requirements</li>
            <li>Assessment of scope, timeline, and budget</li>
            <li>Proposal and agreement preparation</li>
          </ul>

          <h3>Design Phase</h3>
          <ul>
            <li>Concept development and preliminary designs</li>
            <li>Client review and revision process</li>
            <li>Final design approval and documentation</li>
          </ul>

          <h3>Implementation</h3>
          <ul>
            <li>Project management and coordination</li>
            <li>Quality oversight and regular updates</li>
            <li>Final walkthrough and delivery</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Payment Terms</h2>
          <ul>
            <li>Project fees are outlined in individual agreements</li>
            <li>Payment schedule typically follows project milestones</li>
            <li>Late payments may incur additional charges</li>
            <li>Refunds are subject to project stage and agreement terms</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Intellectual Property</h2>
          <p>
            All designs, plans, and creative work remain the intellectual property of shambala 
            until full payment is received. Upon completion of payment, clients receive 
            usage rights for the intended project purpose.
          </p>
        </section>

        <section className="legal-section">
          <h2>Client Responsibilities</h2>
          <ul>
            <li>Provide accurate and complete project information</li>
            <li>Timely review and feedback on design proposals</li>
            <li>Obtain necessary permits and approvals</li>
            <li>Ensure site access for shambala team when required</li>
            <li>Make payments according to agreed schedule</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Revisions and Changes</h2>
          <p>
            The number of included revisions is specified in each project agreement. 
            Additional revisions beyond the included amount will be charged at our 
            standard hourly rate. Significant scope changes may require a new agreement.
          </p>
        </section>

        <section className="legal-section">
          <h2>Project Timeline</h2>
          <p>
            Project timelines are estimates based on standard conditions. Delays may occur 
            due to factors including client feedback timing, permit approvals, site 
            conditions, or force majeure events. We will communicate any timeline 
            adjustments promptly.
          </p>
        </section>

        <section className="legal-section">
          <h2>Limitation of Liability</h2>
          <p>
            shambala's liability is limited to the total value of the project agreement. 
            We are not responsible for construction defects, permit issues, or costs 
            arising from third-party services not directly provided by shambala.
          </p>
        </section>

        <section className="legal-section">
          <h2>Termination</h2>
          <p>
            Either party may terminate the agreement with written notice. Upon termination, 
            client is responsible for payment of all work completed. Any deliverables 
            for paid work will be provided to the client.
          </p>
        </section>

        <section className="legal-section">
          <h2>Privacy and Confidentiality</h2>
          <p>
            We respect client confidentiality and will not disclose project details 
            without permission. Our privacy policy governs the collection and use 
            of personal information.
          </p>
        </section>

        <section className="legal-section">
          <h2>Governing Law</h2>
          <p>
            These terms are governed by the laws of New York State. Any disputes 
            will be resolved through binding arbitration in New York, NY.
          </p>
        </section>

        <section className="legal-section">
          <h2>Updates to Terms</h2>
          <p>
            We reserve the right to update these terms at any time. Continued use 
            of our services constitutes acceptance of revised terms. Existing 
            project agreements remain governed by the terms in effect at signing.
          </p>
        </section>

        <section className="legal-section">
          <h2>Contact Information</h2>
          <p>
            Questions about these terms should be directed to:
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

export default TermsAndConditions;
