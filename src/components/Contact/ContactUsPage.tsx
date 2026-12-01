import React, { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReveal } from "../../lib/useReveal";
import "./ContactUsPage.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[\d\s\-()+]+$/;

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

type FormState = typeof EMPTY_FORM;
type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL = "admin@shambalahomes.com.au";
const PHONE_DISPLAY = "0428 809 166";
const PHONE_TEL = "0428809166";

const options = [
  "New House Construction",
  "Home Renovation",
  "Kitchen & Bathroom Remodel",
  "Home Extension",
];

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const ContactUsPage: React.FC = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef);

  useEffect(() => {
    if (window.location.hash !== "#contact-form") return;
    const id = window.setTimeout(() => {
      document
        .getElementById("contact-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 1200);
    return () => window.clearTimeout(id);
  }, []);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};

    if (!data.name.trim()) next.name = "Please enter your name.";

    if (!data.email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(data.email.trim()))
      next.email = "That doesn't look like a valid email address.";

    if (!data.phone.trim()) next.phone = "Please enter a contact number.";
    else if (
      !PHONE_RE.test(data.phone.trim()) ||
      data.phone.replace(/\D/g, "").length < 6
    )
      next.phone = "That doesn't look like a valid phone number.";

    if (!data.service) next.service = "Please choose a service.";

    if (!data.message.trim())
      next.message = "Tell us a little about your project.";

    return next;
  };

  const setField = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const next = validate(formData);
    setErrors(next);

    if (Object.keys(next).length > 0) {
      const firstInvalid = Object.keys(next)[0];
      document.getElementById(`cup-${firstInvalid}`)?.focus();
      return;
    }

    setShowSuccess(true);
    setFormData(EMPTY_FORM);
    setErrors({});

    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const fieldProps = (field: keyof FormState) => ({
    id: `cup-${field}`,
    name: field,
    value: formData[field],
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `cup-${field}-err` : undefined,
  });

  const fieldError = (field: keyof FormState) =>
    errors[field] && (
      <p className="cup-error" id={`cup-${field}-err`}>
        {errors[field]}
      </p>
    );

  const publicUrl = import.meta.env.BASE_URL || "/";

  return (
    <div className="cup" ref={pageRef}>
      <section className="ed cup-enquire" id="contact-form" aria-labelledby="cup-form-title">
        <div className="ed-top">
          <div className="ed-axis" aria-hidden="true" />

          <div className="ed-head t-label">
            <span>01 · Get in touch</span>
            <span>Enquiries</span>
          </div>

          <div className="ed-intro">
            <h2 id="cup-form-title" className="ed-title" data-rv="up">
              Send us
              <br />a message.
            </h2>
            <div className="ed-aside">
              <p className="ed-lede" data-rv="up" style={delay(0.12)}>
                Fill in a few details and we&apos;ll come back to you within
                24–48 hours.
              </p>
            </div>
          </div>
        </div>

        <div className="cup-grid">
          <form className="cup-form" onSubmit={handleSubmit} noValidate data-rv="up">
            <div className="cup-fields">
              <div className="cup-field">
                <label className="t-label ed-muted" htmlFor="cup-name">
                  Name
                </label>
                <input
                  {...fieldProps("name")}
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  onChange={(e) => setField("name", e.target.value)}
                />
                {fieldError("name")}
              </div>

              <div className="cup-field">
                <label className="t-label ed-muted" htmlFor="cup-phone">
                  Mobile
                </label>
                <input
                  {...fieldProps("phone")}
                  type="tel"
                  autoComplete="tel"
                  placeholder="0400 000 000"
                  onChange={(e) => setField("phone", e.target.value)}
                />
                {fieldError("phone")}
              </div>

              <div className="cup-field">
                <label className="t-label ed-muted" htmlFor="cup-email">
                  Email
                </label>
                <input
                  {...fieldProps("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="jane@example.com"
                  onChange={(e) => setField("email", e.target.value)}
                />
                {fieldError("email")}
              </div>

              <div className="cup-field">
                <label className="t-label ed-muted" htmlFor="cup-service">
                  Service
                </label>
                <div className="cup-select">
                  <select
                    {...fieldProps("service")}
                    onChange={(e) => setField("service", e.target.value)}
                  >
                    <option value="">Select a service</option>
                    {options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
                {fieldError("service")}
              </div>

              <div className="cup-field cup-field--full">
                <label className="t-label ed-muted" htmlFor="cup-message">
                  Project details
                </label>
                <textarea
                  {...fieldProps("message")}
                  rows={4}
                  placeholder="Tell us about your site, timeline and budget."
                  onChange={(e) => setField("message", e.target.value)}
                />
                {fieldError("message")}
              </div>
            </div>

            <div className="cup-form-foot">
              <p className="t-label ed-muted">
                We&apos;ll only use these details to reply to your enquiry.
              </p>
              <button type="submit" className="t-label ed-btn cup-submit">
                Send enquiry
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>

          <aside className="cup-info" data-rv="up" style={delay(0.15)}>
            <p className="t-label ed-muted">Studio</p>
            <h3 className="cup-info-title">Shambala Homes</h3>

            <dl className="cup-info-list">
              <div className="cup-info-row">
                <dt className="t-label ed-muted">Email</dt>
                <dd>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </dd>
              </div>
              <div className="cup-info-row">
                <dt className="t-label ed-muted">Phone</dt>
                <dd>
                  <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
                </dd>
              </div>
              <div className="cup-info-row">
                <dt className="t-label ed-muted">Response</dt>
                <dd>Within 24–48 hours</dd>
              </div>
              <div className="cup-info-row">
                <dt className="t-label ed-muted">Studio</dt>
                <dd>Narangba 4504 — by appointment</dd>
              </div>
              <div className="cup-info-row">
                <dt className="t-label ed-muted">Hours</dt>
                <dd>Monday–Friday, 9am–6pm</dd>
              </div>
            </dl>

            <a href={`mailto:${EMAIL}`} className="t-label ed-link">
              Schedule a call →
            </a>
          </aside>
        </div>
      </section>

      <section className="ed ed--stone cup-calm" aria-labelledby="cup-calm-title">
        <div className="ed-head t-label">
          <span>02 · Our approach</span>
          <span>New builds · Renovations</span>
        </div>

        <div className="cup-calm-grid">
          <div className="cup-calm-media" data-rv="img">
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={`${publicUrl}images/contact/calm-living-mobile.webp`}
              />
              <img
                src={`${publicUrl}images/contact/calm-living-desktop.webp`}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>

          <div className="cup-calm-copy">
            <h2 id="cup-calm-title" className="cup-calm-title" data-rv="up">
              Where considered spaces meet calm living.
            </h2>
            <p className="ed-lede" data-rv="up" style={delay(0.12)}>
              From new builds to thoughtful renovations, we shape architecture
              that balances form, light and everyday life, so your spaces feel
              timeless, not temporary.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="t-label ed-link"
              data-rv="up"
              style={delay(0.2)}
            >
              Book a call →
            </a>
          </div>
        </div>
      </section>

      <section className="ed cup-map" aria-labelledby="cup-map-title">
        <div className="ed-top">
          <div className="ed-axis" aria-hidden="true" />

          <div className="ed-head t-label">
            <span>03 · Find us</span>
            <span>Narangba QLD 4504</span>
          </div>

          <div className="ed-intro">
            <h2 id="cup-map-title" className="ed-title" data-rv="up">
              Find us.
            </h2>
            <div className="ed-aside">
              <p className="ed-lede" data-rv="up" style={delay(0.12)}>
                Drop by, or schedule a visit in advance. We&apos;re happy to
                walk you through everything.
              </p>
            </div>
          </div>
        </div>

        <div className="cup-map-frame" data-rv="up">
          <iframe
            title="Map of Narangba, Queensland"
            src="https://www.google.com/maps?q=Narangba%20QLD%204504&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {showSuccess && (
        <>
          <div className="cup-success-overlay" onClick={() => setShowSuccess(false)} />
          <div className="cup-success" role="status">
            <p className="t-label ed-muted">Enquiry sent</p>
            <h3 className="cup-success-title">Thank you.</h3>
            <p className="cup-success-text">
              Your message has been sent successfully. We&apos;ll get back to
              you soon.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default ContactUsPage;
