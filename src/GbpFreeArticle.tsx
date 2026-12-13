import React, { useEffect } from "react";
import { GBP_FREE_FAQ } from "./gbpFreeFaq";

export const ARTICLE_CSS = `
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
.rwart-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin: 0 0 20px;
  font-family: "Geist Mono", "Fragment Mono", ui-monospace, monospace;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--rw-mut);
}
.rwart-kick {
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--rw-ink);
  color: var(--rw-bone);
}
.rwart-read {
  padding: 5px 10px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--rw-fog);
}
.rwart-h1 {
  font-family: "Funnel Display", "Inter", -apple-system, sans-serif;
  font-weight: 700;
  font-size: clamp(34px, 4.4vw, 52px);
  line-height: 1.06;
  letter-spacing: -0.04em;
  margin: 0 0 32px;
  color: var(--rw-ink);
  text-wrap: balance;
}
.rwart-hero {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  display: block;
  border-radius: 20px;
  margin: 0 0 32px;
  background: color-mix(in srgb, var(--rw-stone) 22%, transparent);
}
.rwart-short {
  background: var(--rw-cloud);
  border-radius: 16px;
  box-shadow: inset 0 0 0 1px var(--rw-fog);
  padding: 20px 22px;
  margin: 0 0 20px;
  font-size: 17px;
  line-height: 1.65;
  color: var(--rw-ink);
}
.rwart-toc {
  background: color-mix(in srgb, var(--rw-cloud) 55%, var(--rw-bone));
  border-radius: 16px;
  box-shadow: inset 0 0 0 1px var(--rw-fog);
  padding: 18px 22px;
  margin: 0 0 36px;
}
.rwart-toc-label {
  margin: 0 0 10px !important;
  font-family: "Geist Mono", "Fragment Mono", ui-monospace, monospace;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--rw-mut);
}
.rwart-toc ul {
  margin: 0 !important;
  padding-left: 18px !important;
  list-style-type: disc;
}
.rwart-toc li {
  margin-bottom: 6px !important;
  font-size: 15.5px;
  line-height: 1.45;
}
.rwart-toc li:last-child {
  margin-bottom: 0 !important;
}
.rwart-toc a {
  color: var(--rw-ink);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.rwart-toc a:hover {
  opacity: 0.75;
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
  .rwart-toc {
    padding: 16px 18px;
  }
}
.rwart-body p {
  margin: 0 0 22px;
}
.rwart-body a:not(.rw-btn) {
  color: var(--rw-ink);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.rwart-body a:not(.rw-btn):hover {
  opacity: 0.75;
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
.rwart-body h3 {
  font-family: "Funnel Display", "Inter", -apple-system, sans-serif;
  font-weight: 700;
  font-size: clamp(20px, 2vw, 24px);
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 32px 0 12px;
  color: var(--rw-ink);
  scroll-margin-top: 96px;
}
.rwart-body ul {
  margin: 0 0 26px;
  padding-left: 24px;
  list-style-type: disc;
}
.rwart-body ol {
  margin: 0 0 26px;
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
.rwart-author {
  font-size: 16px;
  color: var(--rw-mut);
  margin: 0 0 20px !important;
}
.rwart-mid {
  margin: 28px 0 !important;
  padding: 20px 22px;
  border: 1px solid var(--rw-fog);
  border-left: 4px solid #FF7A1A;
  border-radius: 14px;
}
.rwart-mid p {
  margin: 0 0 6px !important;
}
.rwart-mid-h {
  font-weight: 700;
}
.rwart-mid a {
  font-weight: 700;
}
.rwart-cta-wrap {
  margin-top: 24px;
}
.rwart-next {
  margin-top: 44px;
  padding-top: 28px;
  border-top: 1px solid var(--rw-fog);
}
.rwart-next-label {
  margin: 0 0 12px !important;
  font-family: "Geist Mono", "Fragment Mono", ui-monospace, monospace;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--rw-mut);
}
.rwart-next ul {
  margin: 0 !important;
  padding-left: 20px !important;
}
.rwart-next li {
  margin-bottom: 8px !important;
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
.rwart-tablewrap {
  width: 100%;
  overflow-x: auto;
  margin: 0 0 26px;
  border-radius: 14px;
  box-shadow: inset 0 0 0 1px var(--rw-fog);
  background: var(--rw-cloud);
}
.rwart-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  line-height: 1.45;
}
.rwart-table th,
.rwart-table td {
  text-align: left;
  vertical-align: top;
  padding: 12px 14px;
  border-bottom: 1px solid var(--rw-fog);
}
.rwart-table tr:last-child td {
  border-bottom: 0;
}
.rwart-table th {
  font-family: "Geist Mono", "Fragment Mono", ui-monospace, monospace;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--rw-mut);
}
@media (max-width: 767px) {
  .rwart-table {
    font-size: 15px;
  }
  .rwart-table th,
  .rwart-table td {
    padding: 10px 12px;
  }
}
`;

const BtnArrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

export default function GbpFreeArticle() {
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      (window as any).__ltLenis?.scrollTo?.(0, { immediate: true, force: true });
    } catch {}
  }, []);

  return (
    <article className="rw rwart">
      <style dangerouslySetInnerHTML={{ __html: ARTICLE_CSS }} />
      <div className="rwart-col">
        <a href="/blog" className="rwart-back">
          ← All articles
        </a>

        <p className="rwart-meta">
          <span className="rwart-kick">GOOGLE PROFILE</span>
          <span>DEC 11, 2026</span>
          <span className="rwart-read">7 MIN READ</span>
        </p>

        <h1 className="rwart-h1">
          Is Google Business Profile Free? What It Really Costs in Australia
        </h1>

        <div className="rwart-body">
          <div className="rwart-short">
            Short answer: Yes. A Google Business Profile is free. Google doesn't charge to create it, verify it, keep it or get it back after a suspension. You only pay if you choose to: for Google Ads, a paid business email, a website, or someone to set up and look after your profile.
          </div>

          <nav className="rwart-toc" aria-label="In this article">
            <p className="rwart-toc-label">In this article</p>
            <ul>
              <li>
                <a href="#is-google-business-profile-free">Is Google Business Profile free in Australia?</a>
              </li>
              <li>
                <a href="#what-is-free-and-what-costs-money">What is free, and what costs money?</a>
              </li>
              <li>
                <a href="#what-happened-to-the-free-website">What happened to Google's free business website?</a>
              </li>
              <li>
                <a href="#how-much-does-it-cost-to-pay-someone">How much does it cost to pay someone in Australia?</a>
              </li>
              <li>
                <a href="#do-it-yourself-or-pay-someone">Do you need to pay someone, or can you do it yourself?</a>
              </li>
              <li>
                <a href="#how-to-set-up-a-free-profile">How do I set up a free Google Business Profile?</a>
              </li>
              <li>
                <a href="#home-or-online-only-business">Can a home or online-only business get one?</a>
              </li>
              <li>
                <a href="#is-that-google-call-a-scam">Is that call from "Google" about my listing a scam?</a>
              </li>
              <li>
                <a href="#hidden-cost-of-a-free-profile">What is the hidden cost of a free profile?</a>
              </li>
              <li>
                <a href="#real-example-farm-stall">What does a free profile look like when someone looks after it?</a>
              </li>
              <li>
                <a href="#questions-people-ask">Questions people ask</a>
              </li>
            </ul>
          </nav>

          <p>
            Maybe someone rang and said your "Google listing" needs a payment. Or you saw an agency charging every month and wondered what you're actually paying for.
          </p>

          <p>
            Here's the plain answer, with real Australian prices and what to watch out for.
          </p>

          <h2 id="is-google-business-profile-free">Is Google Business Profile free in Australia?</h2>

          <p>
            Yes. A Google Business Profile is the free listing that shows your business on Google Search and Google Maps. It holds your name, opening hours, phone number, photos, reviews and a button for directions.
          </p>

          <p>
            There's no fee to create it, and no fee to keep it running. Google's own help page says it will never try to convince you to pay to maintain your Business Profile, and that includes getting it verified or reinstated. You can read that on <a href="https://support.google.com/business/answer/14509283" target="_blank" rel="noopener noreferrer">Google's Business Profile help page</a>.
          </p>

          <p>
            You might still see the old name, Google My Business. It's the same thing. Google changed the name in 2021.
          </p>

          <h2 id="what-is-free-and-what-costs-money">What is free, and what costs money?</h2>

          <p>
            This is where most of the confusion comes from. Here's a simple split.
          </p>

          <div className="rwart-tablewrap">
            <table className="rwart-table">
              <thead>
                <tr>
                  <th scope="col">What</th>
                  <th scope="col">Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Creating and verifying your profile</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td>Showing on Google Search and Google Maps</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td>Photos, opening hours, services and products</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td>Getting reviews and replying to them</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td>Posting updates and offers on your profile</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td>Your stats (views, calls, direction requests)</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td>Appealing a suspended profile</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td>Google Ads (the "Sponsored" spots)</td>
                  <td>Paid. You set the budget.</td>
                </tr>
                <tr>
                  <td>Business email like you@yourbusiness.com.au (Google Workspace)</td>
                  <td>Paid monthly. A separate product.</td>
                </tr>
                <tr>
                  <td>Your own website and domain name</td>
                  <td>Paid</td>
                </tr>
                <tr>
                  <td>Review or booking tools from other companies</td>
                  <td>Often paid</td>
                </tr>
                <tr>
                  <td>Someone to set it up and look after it</td>
                  <td>Paid, only if you choose</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Google Workspace trips a lot of people up. It has "business" in the name and it costs money, but it's an email and documents product. It has nothing to do with your free profile.
          </p>

          <h2 id="what-happened-to-the-free-website">What happened to Google's free business website?</h2>

          <p>
            Google used to let you build a simple free website from your profile. Those websites were turned off on 5 March 2024. For a while, visitors were sent to the profile instead, and that stopped after 10 June 2024. The details are on <a href="https://support.google.com/business/answer/7178589" target="_blank" rel="noopener noreferrer">Google's help page about these websites</a>.
          </p>

          <p>
            So if you read that a Google profile comes with a free website, that's out of date. If your old site ended in business.site, it's gone.
          </p>

          <p>
            Your profile still works without a website. But a simple site of your own helps people trust you, and it gives Google more information about what you do.
          </p>

          <h2 id="how-much-does-it-cost-to-pay-someone">How much does it cost to pay someone in Australia?</h2>

          <p>
            The profile is free. When you pay someone, you're paying for their time. We looked at prices Australian agencies and freelancers show on their websites in December 2026. Roughly:
          </p>

          <div className="rwart-tablewrap">
            <table className="rwart-table">
              <thead>
                <tr>
                  <th scope="col">Who does it</th>
                  <th scope="col">Setup</th>
                  <th scope="col">Monthly</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>You</td>
                  <td>A$0 (a few hours of your time)</td>
                  <td>A$0 (some time each week)</td>
                </tr>
                <tr>
                  <td>Freelancer</td>
                  <td>About A$100 to A$300</td>
                  <td>About A$100 to A$350</td>
                </tr>
                <tr>
                  <td>Agency, Google profile only</td>
                  <td>About A$299 to A$750</td>
                  <td>About A$199 to A$500</td>
                </tr>
                <tr>
                  <td>Agency, full local SEO</td>
                  <td>Often included</td>
                  <td>About A$800 to A$3,000 or more</td>
                </tr>
                <tr>
                  <td>Help with a suspended profile</td>
                  <td>About A$300 to A$1,500, one time</td>
                  <td>None</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            These are rough ranges, not quotes. Many agencies add 10% GST on top, so check whether a price says "+ GST".
          </p>

          <p>
            What makes the price go up or down:
          </p>

          <ul>
            <li>How many locations you have</li>
            <li>Whether the profile is new, already exists, or is suspended</li>
            <li>How often they post updates and reply to reviews</li>
            <li>Whether it's just the profile, or SEO and a website as well</li>
            <li>The contract. Be careful with a 12-month lock-in for a profile you could look after yourself.</li>
          </ul>

          <p>
            For comparison, Work360Agency sets up a Google Business Profile for A$299, done in 5 working days once we have your details and access. After that, we look after it for A$199 a month if you want ongoing help. Prices are in AUD with no GST added, there's no lock-in, you can buy the setup only, and you always stay the owner of your profile. See how our <a href="/google-business-profile">Google Business Profile management in Australia</a> works.
          </p>

          <aside className="rwart-mid" aria-label="Free check">
            <p className="rwart-mid-h">Not sure what your profile needs?</p>
            <p>We'll check it for free and tell you what to fix first, even if you plan to do it yourself.</p>
            <p><a href="/#free-audit">Get a free profile check &rarr;</a></p>
          </aside>

          <h2 id="do-it-yourself-or-pay-someone">Do you need to pay someone, or can you do it yourself?</h2>

          <p>
            Honest answer: lots of small businesses can do it themselves.
          </p>

          <p>
            <strong>Do it yourself if</strong> you have one location, you can spare a little time each week, you're happy using your phone, and your profile isn't suspended.
          </p>

          <p>
            <strong>Paying for help makes sense if</strong> you don't have the time, your profile is suspended or stuck in verification, an old agency still owns it, you have several locations, or you want posts and review replies done for you every week.
          </p>

          <p>
            One thing you should never pay for: someone to "list you on Google", "verify you with Google" or "keep your listing active". Google does all of that for free.
          </p>

          <h2 id="how-to-set-up-a-free-profile">How do I set up a free Google Business Profile?</h2>

          <ol>
            <li><strong>Search for your business on Google Maps first.</strong> If it's already there, claim it. Don't make a second one.</li>
            <li><strong>Go to <a href="https://business.google.com/aunz/business-profile/" target="_blank" rel="noopener noreferrer">Google Business Profile</a></strong> and sign in with a Google account the business owns, not a staff member's personal account.</li>
            <li><strong>Add your business name</strong> exactly as it's written on your sign, then pick your main category.</li>
            <li><strong>Add your address if customers come to you.</strong> If you go to them, hide your address and add the suburbs you serve.</li>
            <li><strong>Add your phone number, website and opening hours.</strong> Leave the website empty if you don't have one yet.</li>
            <li><strong>Verify.</strong> Google picks the method. Often it's a short video showing your signage, tools or stock.</li>
          </ol>

          <p>
            Then add real photos and ask every customer for an honest review. Never pay for reviews or offer anything in return for them.
          </p>

          <h2 id="home-or-online-only-business">Can a home or online-only business get one?</h2>

          <p>
            <strong>Home-based: yes, if you meet customers in person.</strong> A mobile hairdresser, a tradie or a home baker who delivers can all have a profile. Hide your home address and show the area you serve instead.
          </p>

          <p>
            <strong>Online-only: usually no.</strong> Google says online-only businesses aren't eligible. To qualify, a business has to make in-person contact with customers during its stated hours, either at its place or theirs. You can check the rules on <a href="https://support.google.com/business/answer/13763036" target="_blank" rel="noopener noreferrer">Google's eligibility page</a>.
          </p>

          <p>
            A PO box or a virtual office can't be your profile address. Using one can get the profile suspended.
          </p>

          <h2 id="is-that-google-call-a-scam">Is that call from "Google" about my listing a scam?</h2>

          <p>
            If they want money, yes. Google says it will never ask for a one-time password or PIN, and it will never try to convince you to pay to keep, verify or reinstate your profile.
          </p>

          <p>
            Warning signs:
          </p>

          <ul>
            <li>They say your listing will be removed or "expire" unless you pay</li>
            <li>They ask you to read out a code that was just sent to your phone</li>
            <li>A recorded voice says "press 1 to verify your business"</li>
            <li>They promise you first place on Google Maps</li>
          </ul>

          <p>
            What to do: hang up. Don't press any buttons and don't read out any code. Then log in to your profile yourself to check that everything is fine.
          </p>

          <p>
            Honest agencies do contact businesses sometimes. A real one tells you exactly who they are, never pretends to be Google, and never says your listing is about to be deleted.
          </p>

          <h2 id="hidden-cost-of-a-free-profile">What is the hidden cost of a free profile?</h2>

          <p>
            Free doesn't come with a support line. If Google suspends your profile, there's no number to ring. You fill in an appeal form and wait.
          </p>

          <p>
            Common causes are extra words in the business name, a PO box address, two profiles for one business, or lots of big changes on the same day. The real cost is the calls and visits you miss while your profile is down.
          </p>

          <p>
            If it's already happened, read our guide: <a href="/blog/google-business-profile-suspended">Google Business Profile suspended in Australia? How to get it back</a>.
          </p>

          <h2 id="real-example-farm-stall">What does a free profile look like when someone looks after it?</h2>

          <p>
            West Road Farm is an organic farm stall in Henley Brook, in Perth's Swan Valley. We started looking after their Google profile and social media in late August 2026. Here is what their profile stats show:
          </p>

          <ul>
            <li><strong>June 2026:</strong> 49 profile views</li>
            <li><strong>September 2026:</strong> 1,653 profile views</li>
            <li><strong>October and November 2026, together:</strong> 4,156 profile views</li>
          </ul>

          <p>
            The farm didn't pay Google anything for this. The profile was free. The work was keeping the details complete and correct, and adding fresh photos and updates. Every business is different, so we can't promise the same numbers for you. You can read the <a href="/case-studies/west-road-farm">full West Road Farm case study</a>.
          </p>

          <h2 id="questions-people-ask">Questions people ask</h2>

          {GBP_FREE_FAQ.map((item) => (
            <p key={item.question}>
              <strong className="rwart-faq-q">{item.question}</strong>
              {item.answer}
            </p>
          ))}

          <h2 id="need-a-hand">Need a hand?</h2>

          <p>
            Your Google profile is free, and you can absolutely run it yourself. If you'd rather spend that time on your business, we can set it up or look after it each month.
          </p>

          <p>
            If you just want to know where you stand, ask for a free check. We'll tell you what's missing and what to fix first.
          </p>

          <hr className="rwart-hr" />

          <p className="rwart-author">
            Written by <a href="/about">Sharanpreet Singh</a>, founder of Work360Agency. He sets up and looks after Google Business Profiles for Australian small businesses, and has completed Google and Meta digital marketing courses.
          </p>

          <div className="rwart-cta-wrap">
            <a href="/#free-audit" className="rw-btn rw-solid rwart-btn">
              <span className="rw-face">
                <span className="rw-fill" aria-hidden="true" />
                <span className="rw-lbl">
                  <span className="rw-roll">
                    <span className="rw-l1">Get a free Google profile check</span>
                    <span className="rw-l2" aria-hidden="true">
                      Get a free Google profile check
                    </span>
                  </span>
                </span>
                <span className="rw-arr" aria-hidden="true">
                  <span className="rw-a1">
                    <BtnArrow />
                  </span>
                  <span className="rw-a2">
                    <BtnArrow />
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

          <div className="rwart-next">
            <p className="rwart-next-label">Read next</p>
            <ul>
              <li>
                <a href="/blog/google-business-profile-suspended">
                  Google Business Profile suspended? How to get it back
                </a>
              </li>
              <li>
                <a href="/google-business-profile">
                  Google Business Profile setup and management
                </a>
              </li>
              <li>
                <a href="/blog/local-seo-perth">
                  Local SEO in Perth: what still moves the Google map pack
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
