import React, { useEffect } from "react";

export const SERVICE_PAGE_CSS = `
.rwart {
  --rw-bone: #EEEEE8;
  --rw-ink: #0D0E10;
  --rw-brass: #D4FF3A;
  --rw-pine: #16181B;
  --rw-fog: #DCDCD3;
  --rw-stone: #75766F;
  --rw-cloud: #FFFFFF;
  --rw-night: #08090A;
  --rw-mut: color-mix(in srgb, var(--rw-stone) 60%, var(--rw-ink));
  background: var(--rw-bone);
  color: var(--rw-ink);
  font-family: "Funnel Sans", "Inter", system-ui, -apple-system, sans-serif;
  padding: clamp(120px, 12vw, 160px) 20px clamp(88px, 10vw, 140px);
  width: 100%;
}
.rwart-col {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}
.rwart-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: "Geist Mono", "Fragment Mono", ui-monospace, monospace;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--rw-mut);
  text-decoration: none;
  margin-bottom: 28px;
  transition: color 0.25s ease;
}
.rwart-back:hover {
  color: var(--rw-ink);
}
.rwart-h1 {
  font-family: "Funnel Display", "Inter", -apple-system, sans-serif;
  font-weight: 700;
  font-size: clamp(34px, 4.4vw, 52px);
  line-height: 1.06;
  letter-spacing: -0.04em;
  margin: 0 0 28px;
  color: var(--rw-ink);
  text-wrap: balance;
}
.rwart-short {
  background: var(--rw-cloud);
  border-radius: 16px;
  box-shadow: inset 0 0 0 1px var(--rw-fog);
  padding: 20px 22px;
  margin: 0 0 32px;
  font-size: 17px;
  line-height: 1.65;
  color: var(--rw-ink);
}
.rwart-body {
  font-size: 18px;
  line-height: 1.7;
  color: var(--rw-ink);
}
@media (max-width: 767px) {
  .rwart-body {
    font-size: 17px;
  }
  .rwart-short {
    font-size: 16.5px;
    padding: 18px 18px;
  }
}
.rwart-body p {
  margin: 0 0 22px;
}
.rwart-body h2 {
  font-family: "Funnel Display", "Inter", -apple-system, sans-serif;
  font-weight: 700;
  font-size: clamp(24px, 2.6vw, 32px);
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 44px 0 16px;
  color: var(--rw-ink);
  scroll-margin-top: 96px;
}
.rwart-body ul {
  margin: 0 0 26px;
  padding-left: 24px;
  list-style-type: disc;
}
.rwart-body ol {
  margin: 0 0 22px;
  padding-left: 24px;
  list-style-type: decimal;
}
.rwart-body li {
  margin-bottom: 10px;
}
.rwart-faq-q {
  display: block;
  font-weight: 700;
  margin-bottom: 4px;
}
.rwart-hr {
  border: 0;
  border-top: 1px solid var(--rw-fog);
  margin: 44px 0 32px;
}
.rwart-cta-wrap {
  margin-top: 24px;
}
.rwart-btn.rw-btn {
  --face: var(--rw-brass);
  --rim: transparent;
  --fill: var(--rw-ink);
  --fg: var(--rw-ink);
  --fg2: var(--rw-bone);
  --chip: var(--rw-ink);
  --chipfg: var(--rw-brass);
  --chip2: var(--rw-brass);
  --chipfg2: var(--rw-ink);
  --ring: var(--rw-bone);
}
`;

export default function LocalSeoPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      (window as any).__ltLenis?.scrollTo?.(0, { immediate: true, force: true });
    } catch {}
  }, []);

  return (
    <article className="rw rwart">
      <style dangerouslySetInnerHTML={{ __html: SERVICE_PAGE_CSS }} />
      <div className="rwart-col">
        <a href="/#services" className="rwart-back">
          ← All services
        </a>

        <h1 className="rwart-h1">
          Local SEO services for small businesses in Perth and across Australia
        </h1>

        <div className="rwart-short">
          We help small businesses show up when people nearby search on Google. We fix your website and Google profile, find the words your customers search, and build trusted links. From A$900 a month, no lock-in.
        </div>

        <div className="rwart-body">
          <h2 id="who-is-this-for">Who is this small business SEO for?</h2>
          <p>
            Cafes, tradies, landscapers, locksmiths, pest control, salons, clinics, farm stalls and shops that get customers from Google, but don't show up on page one.
          </p>

          <h2 id="seo-for-tradies-and-landscapers">Do you do SEO for tradies and landscapers?</h2>
          <p>
            Yes. For trades, most jobs come from people searching a service plus a suburb, like "landscaper Rockingham" or "locksmith near me". So we make sure Google can see exactly which jobs you do and which suburbs you go to.
          </p>
          <p>
            That means a clear service area on your Google Business Profile, a page on your website for each main service, real photos of finished jobs, and asking every customer for an honest review. We never tell customers what to write, because Google doesn't allow it. No fake reviews, and no made-up addresses.
          </p>

          <h2 id="local-seo-for-perth-from-a-remote-agency">Can a remote agency do local SEO for a Perth business?</h2>
          <p>
            Yes. Local SEO doesn't need a desk in Perth. It needs the right work on your website, your Google Business Profile and the sites that link to you.
          </p>
          <p>
            Work360Agency is run by founder Sharanpreet Singh from Punjab, India. We don't have a Perth office, and we don't pretend to. You deal with the founder directly by email or WhatsApp, and you get updates you can read when it suits you.
          </p>
          <p>
            We can help businesses anywhere in Perth and WA, from Joondalup to Rockingham and Mandurah. Whether you're a tradie in Wangara, a cafe in Fremantle or a clinic in Joondalup, the job is the same: make sure Google knows exactly what you do and which suburbs you serve, then give it reasons to trust you over the business down the road.
          </p>

          <h2 id="what-do-you-get-each-month">What do you get each month? (from A$900 a month)</h2>
          <p>Everything in our Google Business Profile plan, plus SEO work on your website and listings:</p>
          <ul>
            <li><strong>Google Business Profile:</strong> one post every week, a reply to every review within 2 working days, and the photos you send us uploaded.</li>
            <li><strong>One page a month:</strong> we improve one page on your website, or write one new service or suburb page.</li>
            <li><strong>Website fixes:</strong> we fix the 5 most important problems we find (speed, mobile, errors). If we don't have access to your website, we write them down clearly for your web person.</li>
            <li><strong>Directory listings:</strong> we set up or fix your listing on 5 Australian directories, with the same name, address and phone everywhere.</li>
            <li><strong>Links:</strong> we look for real local link chances, like your suppliers and local groups. We don't promise a number of links, because bought or fake links can hurt you.</li>
            <li><strong>Monthly report by email:</strong> rankings, calls, direction requests, website clicks and a list of the work we did.</li>
          </ul>

          <h2 id="what-happens-in-the-first-30-days">What happens in the first 30 days?</h2>
          <ol>
            <li><strong>Week 1:</strong> free audit and a keyword map (the exact words your customers type). See <a href="/case-studies/west-road-farm#day-one-audit">what a real day-one audit found</a>.</li>
            <li><strong>Week 2:</strong> we fix your Google Business Profile.</li>
            <li><strong>Week 3:</strong> website fixes and your first 5 directory listings.</li>
            <li><strong>Week 4:</strong> your first improved or new page, and your first report.</li>
          </ol>

          <h2 id="what-does-a-normal-month-look-like">What does a normal month of local SEO look like?</h2>
          <p>After the first 30 days, most months follow the same simple rhythm:</p>
          <ul>
            <li><strong>Every week:</strong> a new post on your Google Business Profile, replies to new reviews, and a quick check that your profile details are still right.</li>
            <li><strong>Early in the month:</strong> we check your rankings and what people searched to find you, then pick the one page that will help most.</li>
            <li><strong>Middle of the month:</strong> we write or improve that page, fix the next website problems on the list, and add or fix 5 directory listings.</li>
            <li><strong>End of the month:</strong> your report by email. It shows what we did, what changed, and what we plan next, in plain English.</li>
          </ul>
          <p>
            If something urgent comes up, like a wrong phone number on Google or a bad review, message us and we deal with it in our next working hours. You don't have to wait for the next month.
          </p>

          <h2 id="what-results-have-we-seen">What results have we seen?</h2>
          <p>
            West Road Farm, a farm stall in Western Australia: In September 2026, our first full month of work, 1,653 people viewed the profile and there were 98 profile interactions (calls, directions, website clicks and messages).
          </p>
          <p>
            Before we started, in June 2026, the profile had 49 views. Read the <a href="/case-studies/west-road-farm">full West Road Farm case study</a>.
          </p>
          <div className="rwart-short">
            <p>
              "We run West Road Farm, an organic farm stall in the Swan Valley, Perth. Sharanpreet from Work360Agency took over our Google Business Profile in August and set it up properly. Our profile views on Google went from 49 in June to 1,653 in September. Locals now find us much more easily on Google Maps."
            </p>
            <p>
              West Road Farm, 5-star review on <a href="https://www.trustpilot.com/review/work360agency.com" target="_blank" rel="noopener noreferrer">Trustpilot</a>
            </p>
          </div>
          <p>
            This is one business, and results depend on your area and your competition. We show you the real reports, not just the good numbers.
          </p>

          <h2 id="local-seo-and-google-ai-answers">Will local SEO help me show up in Google's AI answers?</h2>
          <p>
            It can help, but nobody can promise it. Google's AI answers, like AI Overviews, are built from the same web pages and listings that normal search uses. So the work that helps you rank also gives the AI clear facts it can trust.
          </p>
          <p>That's why we focus on:</p>
          <ul>
            <li><strong>Clear facts:</strong> your services, suburbs, hours and prices written in plain words on your website and Google profile.</li>
            <li><strong>The same details everywhere:</strong> your business name, address and phone the same on every site.</li>
            <li><strong>Pages that answer real questions:</strong> the questions customers actually ask, with the answer straight under the heading.</li>
            <li><strong>Honest reviews:</strong> real customers in their own words.</li>
          </ul>

          <h2 id="what-we-never-do">What local SEO work do we never do?</h2>
          <ul>
            <li>Fake reviews, paid reviews, or telling customers what to write.</li>
            <li>Fake addresses or virtual offices to get on Google Maps.</li>
            <li>Bought links or link networks.</li>
            <li>Stuffing keywords into your business name.</li>
            <li>Copy-paste suburb pages where only the suburb name changes.</li>
          </ul>
          <p>
            These shortcuts can work for a while, then get your profile suspended or your site pushed down. If that has already happened to you, read <a href="/blog/google-business-profile-suspended">what to do when your Google Business Profile is suspended</a>.
          </p>

          <h2 id="how-to-choose-an-seo-company-in-perth">How do you choose the best SEO company in Perth?</h2>
          <p>
            There's no single "best" SEO company for every business. Whether you hire an SEO company, a consultant or a specialist, these five checks help you pick one you can trust:
          </p>
          <ul>
            <li><strong>No lock-in.</strong> You should be able to leave with short notice, not a 12-month contract.</li>
            <li><strong>Your accounts stay yours.</strong> Your website, domain and Google Business Profile should be in your name, with the agency added as a manager.</li>
            <li><strong>Plain monthly reports.</strong> You should see what was done and what changed, like calls, direction requests and rankings.</li>
            <li><strong>No first-place guarantees.</strong> Nobody controls Google's rankings. A promise of "number one" is a red flag.</li>
            <li><strong>Real results you can check.</strong> Ask for a real example, ideally a business like yours, and read their reviews.</li>
          </ul>
          <p>
            We're happy to be judged on the same checks. Ask for a free audit and see how we work before you decide.
          </p>

          <h2 id="how-we-work">How we work</h2>
          <ol>
            <li>Free audit</li>
            <li>Written plan</li>
            <li>Monthly work</li>
            <li>Monthly report</li>
          </ol>
          <p>Everything is done by email or WhatsApp.</p>

          <h2 id="questions-people-ask">Questions people ask</h2>

          <p>
            <strong className="rwart-faq-q">How long does SEO take?</strong>
            Usually 3 to 6 months.
          </p>

          <p>
            <strong className="rwart-faq-q">Can you guarantee first place on Google?</strong>
            No. Nobody can promise that honestly.
          </p>

          <p>
            <strong className="rwart-faq-q">Do I need a website?</strong>
            It helps a lot. We can build one from A$999.
          </p>

          <p>
            <strong className="rwart-faq-q">What happens if I stop?</strong>
            Your website and Google profile stay yours.
          </p>

          <p>
            <strong className="rwart-faq-q">How much does local SEO cost in Perth?</strong>
            Our local SEO starts from A$900 a month, with no lock-in. If you only need your Google profile fixed, setup is A$299, then A$199 a month. Prices are in AUD with no GST added.
          </p>

          <p>
            <strong className="rwart-faq-q">Do I need a shopfront in Perth to show on Google Maps?</strong>
            No. If you travel to your customers, like most tradies, you can hide your address and show the suburbs you serve. You do need to meet customers in person. Online-only businesses can't have a Google profile.
          </p>

          <p>
            <strong className="rwart-faq-q">How many suburb pages should my website have?</strong>
            Only one for each area you really serve, and only if you have something real to say, like jobs you did there. Pages that just swap the suburb name can hurt you.
          </p>

          <p>
            <strong className="rwart-faq-q">Do you have an office in Perth?</strong>
            No. We work remotely from Punjab, India, and do everything by email or WhatsApp. You always deal with the founder directly.
          </p>

          <p>
            Only need your Google profile fixed? See our <a href="/google-business-profile">Google profile setup, from A$299</a>.
          </p>

          <p>All prices in AUD.</p>

          <hr className="rwart-hr" />

          <div className="rwart-cta-wrap">
            <a href="/#free-audit" className="rw-btn rw-solid rwart-btn">
              <span className="rw-face">
                <span className="rw-fill" aria-hidden="true" />
                <span className="rw-lbl">
                  <span className="rw-roll">
                    <span className="rw-l1">Get a free audit</span>
                    <span className="rw-l2" aria-hidden="true">
                      Get a free audit
                    </span>
                  </span>
                </span>
                <span className="rw-arr" aria-hidden="true">
                  <span className="rw-a1">
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </span>
                  <span className="rw-a2">
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </span>
                </span>
              </span>
              <span className="rw-ping" aria-hidden="true">
                <i className="rw-ping-r" />
                <b>
                  <span>1</span>
                  <span>+1</span>
                </b>
              </span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
