import React, { useEffect } from "react";
import { SERVICE_PAGE_CSS } from "./LocalSeoPage";
import { REINSTATEMENT_FAQ_ITEMS } from "./reinstatementFaq";

// /google-business-profile-reinstatement (12 Dec 2026). Service page for suspended profiles.
// Facts match the suspended blog and the GBP page: free first check, A$199 one-time appeal help,
// monthly care clients get their first appeal free, the owner sends the appeal. No guarantees,
// never "risk-free", no refund-if-not-reinstated promise.

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export default function GbpReinstatementPage() {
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

        <h1 className="rwart-h1">Google Business Profile reinstatement help for Australian businesses</h1>

        <div className="rwart-short">
          Profile suspended? We check the likely reason for free. If you want help, we prepare your appeal for A$199, one time: a full rules check, the fixes to make, the papers to send and the appeal text. You send it from your own account. Nobody can promise Google will say yes.
        </div>

        <div className="rwart-body">
          <h2 id="can-you-get-my-profile-back">Can you get my suspended Google Business Profile back?</h2>
          <p>
            Often, yes, if the problem gets fixed and the appeal has good proof. But only Google decides, and not every case ends well. Anyone who promises reinstatement, or calls it risk-free, is guessing.
          </p>
          <p>
            What we can do is make sure your one appeal is as strong as possible. Google says you can submit an appeal only once for the same issue, and it only looks again if you send new evidence. So it pays to get it right the first time.
          </p>

          <h2 id="what-do-you-get-for-a199">What do you get for A$199?</h2>
          <ul>
            <li><strong>A full rules check:</strong> we compare your profile with Google's guidelines line by line and find the most likely reason for the suspension.</li>
            <li><strong>A list of fixes:</strong> exactly what to change, and just as important, what not to touch. Random changes can make things worse.</li>
            <li><strong>A list of papers:</strong> the documents that fit your business and match your name and address, like your ABN record, ASIC business name record, a utility bill or photos of your signage.</li>
            <li><strong>Your appeal, written:</strong> a short, calm explanation ready to paste into Google's Appeals Tool.</li>
          </ul>
          <p>
            On our monthly Google profile care? Your first appeal is included free. See <a href="/google-business-profile">Google Business Profile management</a>.
          </p>

          <h2 id="how-does-it-work">How does it work?</h2>
          <ol>
            <li><strong>Send us your business name</strong> and, if you can, a screenshot of the Appeals Tool page. Use the free audit form or WhatsApp.</li>
            <li><strong>Free check:</strong> we tell you the likely reason and whether an appeal makes sense.</li>
            <li><strong>If you want our help,</strong> you pay A$199 by bank transfer in AUD.</li>
            <li><strong>We send you</strong> the fixes, the papers list and the appeal text.</li>
            <li><strong>You make the fixes and send the appeal</strong> from the Google account that owns the profile. Only an owner or manager can appeal.</li>
            <li><strong>Google reviews it.</strong> Google says this can take up to 5 business days. Some take longer.</li>
          </ol>

          <h2 id="why-was-my-profile-suspended">Why do Google Business Profiles get suspended?</h2>
          <p>Google says it may suspend profiles that don't follow its guidelines. Common reasons for small businesses:</p>
          <ul>
            <li>Extra words in the business name, like "Joe's Plumbing Perth Cheap 24/7".</li>
            <li>A home address showing when customers don't visit you.</li>
            <li>Two profiles for the same business.</li>
            <li>A PO box or virtual office used as the address.</li>
            <li>Lots of big changes made at once.</li>
            <li>"Suspicious activity", sometimes when Google flags a real business by mistake.</li>
          </ul>
          <p>
            For the full step-by-step guide, read <a href="/blog/google-business-profile-suspended">Google Business Profile suspended in Australia? How to get it back</a>.
          </p>

          <h2 id="do-you-need-access">Do you need access to my profile?</h2>
          <p>
            Not for the free check. A screenshot is enough. Never send anyone your Google password. If you want us to make the fixes for you, add us as a manager. You stay the owner, and we remove ourselves when the job is done if you want.
          </p>

          <h2 id="what-if-google-says-no">What if Google says no?</h2>
          <p>
            If the status shows Not Approved, Google will only look again if you send new evidence that wasn't in the first appeal, like a utility bill you didn't send or a photo of your signage. We tell you honestly if we think another try has a real chance.
          </p>

          <h2 id="what-we-wont-do">What won't we do?</h2>
          <ul>
            <li>Promise that your profile will come back.</li>
            <li>Make a new profile for the same business.</li>
            <li>Create or change documents. Every paper must be real.</li>
            <li>Claim to have a contact inside Google.</li>
          </ul>

          <h2 id="who-are-we">Who will help me?</h2>
          <p>
            Work360Agency is a founder-led, remote agency. Founder Sharanpreet Singh does the work himself, from Punjab, India, for small businesses across Australia. We don't have a Perth office. We set up and look after Google Business Profiles, like the one for <a href="/case-studies/west-road-farm">West Road Farm in the Swan Valley</a>. Read more <a href="/about">about us</a>.
          </p>

          <h2 id="questions-people-ask">Questions people ask</h2>
          {REINSTATEMENT_FAQ_ITEMS.map((f) => (
            <p key={f.question}>
              <strong className="rwart-faq-q">{f.question}</strong>
              {f.answer}
            </p>
          ))}

          <p>All prices in AUD.</p>

          <hr className="rwart-hr" />

          <div className="rwart-cta-wrap">
            <a href="/#free-audit" className="rw-btn rw-solid rwart-btn">
              <span className="rw-face">
                <span className="rw-fill" aria-hidden="true" />
                <span className="rw-lbl">
                  <span className="rw-roll">
                    <span className="rw-l1">Get a free check</span>
                    <span className="rw-l2" aria-hidden="true">
                      Get a free check
                    </span>
                  </span>
                </span>
                <span className="rw-arr" aria-hidden="true">
                  <span className="rw-a1">
                    <Arrow />
                  </span>
                  <span className="rw-a2">
                    <Arrow />
                  </span>
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
