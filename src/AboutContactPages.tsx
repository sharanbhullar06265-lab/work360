import React, { useEffect } from "react";
import { LEGAL_CSS } from "./LegalPages";

// /about and /contact (12 Dec 2026). Same look as the legal pages (rwart), plus a founder photo
// block and simple contact rows. Facts from the owner, 11 Dec 2026. No Perth office, no calls.

const EXTRA_CSS = `
.rwab-founder {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0 0 36px;
}
.rwab-photo {
  width: 120px;
  height: 120px;
  flex: 0 0 120px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--rw-cloud);
  border: 1px solid color-mix(in srgb, var(--rw-ink) 12%, transparent);
}
.rwab-founder-name {
  font-family: "Funnel Display", "Inter", -apple-system, sans-serif;
  font-weight: 700;
  font-size: 22px;
  letter-spacing: -0.02em;
  margin: 0 0 4px;
  color: var(--rw-ink);
}
.rwab-founder-role {
  font-family: "Geist Mono", "Fragment Mono", ui-monospace, monospace;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--rw-mut);
  margin: 0;
}
@media (max-width: 480px) {
  .rwab-photo { width: 96px; height: 96px; flex-basis: 96px; }
  .rwab-founder { gap: 16px; }
}
.rwab-rows {
  display: grid;
  gap: 12px;
  margin: 0 0 28px;
}
.rwab-row {
  background: var(--rw-cloud);
  border: 1px solid color-mix(in srgb, var(--rw-ink) 10%, transparent);
  border-radius: 14px;
  padding: 18px 20px;
}
.rwab-row-label {
  font-family: "Geist Mono", "Fragment Mono", ui-monospace, monospace;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--rw-mut);
  margin: 0 0 6px;
}
.rwab-row-value {
  font-size: 19px;
  font-weight: 600;
  margin: 0;
  overflow-wrap: anywhere;
}
.rwab-row-note {
  font-size: 15px;
  color: var(--rw-mut);
  margin: 6px 0 0;
}
.rwart-body .rwab-row-value a { text-decoration: underline; }
/* Small screens + touch: the site's button CSS hides the 2nd label line, so on hover/tap the
   1st line slid away and the button looked empty. Keep the label in place on these pages. */
@media (max-width: 600px), (hover: none) {
  .rwart .rw-btn:hover .rw-l1,
  .rwart .rw-btn:focus-visible .rw-l1 { translate: none; }
}
`;

function useTopOnOpen() {
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      (window as any).__ltLenis?.scrollTo?.(0, { immediate: true, force: true });
    } catch {}
  }, []);
}

function ArrowSvg() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

function Btn({ href, label, ghost }: { href: string; label: string; ghost?: boolean }) {
  return (
    <a href={href} className={ghost ? "rw-btn rw-ghost rwart-btn-ghost" : "rw-btn rw-solid rwart-btn-solid"}>
      <span className="rw-face">
        <span className="rw-fill" aria-hidden="true" />
        <span className="rw-lbl">
          <span className="rw-roll">
            <span className="rw-l1">{label}</span>
            <span className="rw-l2" aria-hidden="true">
              {label}
            </span>
          </span>
        </span>
        <span className="rw-arr" aria-hidden="true">
          <span className="rw-a1">
            <ArrowSvg />
          </span>
          <span className="rw-a2">
            <ArrowSvg />
          </span>
        </span>
      </span>
    </a>
  );
}

const WHATSAPP_URL =
  "https://wa.me/918872717771?text=" + encodeURIComponent("Hi Work360Agency, I found you on your website.");

export function AboutPage() {
  useTopOnOpen();
  return (
    <article className="rw rwart">
      <style dangerouslySetInnerHTML={{ __html: LEGAL_CSS + EXTRA_CSS }} />
      <div className="rwart-col">
        <a href="/" className="rwart-back">
          ← Back to home
        </a>

        <h1 className="rwart-h1">About Work360Agency</h1>

        <p className="rwart-meta">
          <span>FOUNDER-LED · REMOTE · FOR AUSTRALIAN SMALL BUSINESSES</span>
        </p>

        <div className="rwab-founder">
          <img
            className="rwab-photo"
            src="/assets/founder-sharanpreet-480.webp"
            srcSet="/assets/founder-sharanpreet-480.webp 480w, /assets/founder-sharanpreet-800.webp 800w"
            sizes="120px"
            width={120}
            height={120}
            alt="Sharanpreet Singh, founder of Work360Agency"
            loading="eager"
            decoding="async"
          />
          <div>
            <p className="rwab-founder-name">Sharanpreet Singh</p>
            <p className="rwab-founder-role">Founder, Work360Agency</p>
          </div>
        </div>

        <div className="rwart-body">
          <p>
            Hi, I&apos;m Sharanpreet. I started Work360Agency in 2026 to help small businesses in Australia get found
            on Google, look good online and get more customers.
          </p>

          <h2>Who runs Work360Agency?</h2>
          <p>
            Work360Agency is founder-led. I do the work on your account myself, from the first audit to the monthly
            report. You talk to the person who does the work.
          </p>

          <h2>How did Work360Agency start?</h2>
          <p>
            I have worked in marketing since 2022. Before the agency, I ran my own Shopify brand and did all of its
            marketing myself. Then I helped one or two businesses with their marketing. It went well, so in 2026 I
            started Work360Agency and began charging for the work.
          </p>

          <h2>Where is Work360Agency based?</h2>
          <p>
            We work remotely from Ferozepur, Punjab, India. We don&apos;t have a Perth office. We work with small
            businesses across Australia, and we keep Perth hours: every day from 1:30 PM to 6:30 PM Perth time. You can
            reach us on WhatsApp or by email.
          </p>

          <h2>What does Work360Agency help with?</h2>
          <ul>
            <li>
              <a href="/google-business-profile">Google Business Profile</a> setup, fixes and monthly care
            </li>
            <li>
              <a href="/local-seo">Local SEO</a>, so people nearby find you on Google
            </li>
            <li>
              <a href="/social-media-management">Social media management</a> for Facebook and Instagram
            </li>
            <li>Websites, branding and logo design</li>
          </ul>

          <h2>What results has Work360Agency had?</h2>
          <p>
            Our first client is West Road Farm, a farm stall in Swan Valley, WA. Their Google profile views went from
            49 in June to 1,653 in September 2026. You can read how we did it, with the real reports, in the{" "}
            <a href="/case-studies/west-road-farm">West Road Farm case study</a>.
          </p>

          <h2>What training does the founder have?</h2>
          <ul>
            <li>
              Google, Foundations of Digital Marketing and E-commerce (Coursera, October 2026).{" "}
              <a href="https://coursera.org/verify/8KNFQX3VI7GL" target="_blank" rel="noopener noreferrer">
                Check the certificate
              </a>
            </li>
            <li>
              Meta, Introduction to Social Media Marketing (Coursera, November 2026).{" "}
              <a href="https://coursera.org/verify/2XIK0SI49CNM" target="_blank" rel="noopener noreferrer">
                Check the certificate
              </a>
            </li>
          </ul>

          <h2>How does Work360Agency work with clients?</h2>
          <ul>
            <li>Your Google profile, pages and ad accounts stay in your name. We only get manager access.</li>
            <li>You get honest reports with real numbers. We never promise a number one ranking.</li>
            <li>We ask every customer for an honest review, and we never tell them what to write.</li>
          </ul>

          <p>
            You can also find me on{" "}
            <a href="https://www.linkedin.com/in/sharanpreet-singh-069378440/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            .
          </p>

          <div className="rwart-404-actions">
            <Btn href="/#free-audit" label="Get a free audit" />
            <Btn href="/contact" label="Contact us" ghost />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ContactPage() {
  useTopOnOpen();
  return (
    <article className="rw rwart">
      <style dangerouslySetInnerHTML={{ __html: LEGAL_CSS + EXTRA_CSS }} />
      <div className="rwart-col">
        <a href="/" className="rwart-back">
          ← Back to home
        </a>

        <h1 className="rwart-h1">Contact Work360Agency</h1>

        <p className="rwart-meta">
          <span>WE REPLY WITHIN 24 HOURS</span>
        </p>

        <div className="rwart-body">
          <h2>How can I contact Work360Agency?</h2>
          <div className="rwab-rows">
            <div className="rwab-row">
              <p className="rwab-row-label">WhatsApp</p>
              <p className="rwab-row-value">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  +91 88727 17771
                </a>
              </p>
              <p className="rwab-row-note">WhatsApp messages only. We don&apos;t take phone calls.</p>
            </div>
            <div className="rwab-row">
              <p className="rwab-row-label">Email</p>
              <p className="rwab-row-value">
                <a href="mailto:hello@work360agency.com">hello@work360agency.com</a>
              </p>
            </div>
          </div>

          <h2>When can I reach you?</h2>
          <p>
            Every day from 1:30 PM to 6:30 PM Perth time. Message us any time, and we reply within 24 hours.
          </p>

          <h2>Can I get a free audit?</h2>
          <p>
            Yes. Fill in the short <a href="/#free-audit">free audit form</a> and we will look at how your business
            shows up on Google and tell you what to fix first. It&apos;s free.
          </p>

          <h2>Where is Work360Agency based?</h2>
          <p>
            We work remotely from Ferozepur, Punjab, India, and we work with small businesses across Australia. We
            don&apos;t have a Perth office, so all our work is done online. <a href="/about">Read more about us</a>.
          </p>

          <div className="rwart-404-actions">
            <Btn href="/#free-audit" label="Get a free audit" />
          </div>
        </div>
      </div>
    </article>
  );
}
