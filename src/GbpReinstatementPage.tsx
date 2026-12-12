import React, { useEffect } from "react";
import { SERVICE_PAGE_CSS } from "./LocalSeoPage";
import { REINSTATEMENT_FAQ_ITEMS } from "./reinstatementFaq";

// /google-business-profile-reinstatement (12 Dec 2026). Service page for suspended profiles.
// Facts match the suspended blog and the GBP page: free first check, A$199 one-time appeal help,
// monthly care clients get their first appeal free, the owner sends the appeal. No guarantees,
// never "risk-free", no refund-if-not-reinstated promise.

const EXTRA_CSS = `
.rwrs-stop {
  margin: 0 0 32px;
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--rw-cloud);
  border: 1px solid var(--rw-fog);
  border-left: 4px solid #FF7A1A;
  font-size: 17px;
  line-height: 1.6;
}
.rwrs-stop p { margin: 0 0 8px; font-weight: 700; }
.rwrs-stop ul { margin: 0; padding-left: 22px; list-style: disc; }
.rwrs-stop li { margin-bottom: 6px; }
.rwrs-tablewrap {
  width: 100%;
  overflow-x: auto;
  margin: 0 0 26px;
  border-radius: 14px;
  box-shadow: inset 0 0 0 1px var(--rw-fog);
  background: var(--rw-cloud);
}
.rwrs-table { width: 100%; border-collapse: collapse; font-size: 16px; line-height: 1.45; }
.rwrs-table th, .rwrs-table td { text-align: left; vertical-align: top; padding: 12px 14px; border-bottom: 1px solid var(--rw-fog); }
.rwrs-table tr:last-child td { border-bottom: 0; }
.rwrs-table th { font-family: "Geist Mono", "Fragment Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--rw-mut); }
@media (max-width: 600px) { .rwrs-table { font-size: 15px; } .rwrs-table th, .rwrs-table td { padding: 10px 12px; } }
`;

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
      <style dangerouslySetInnerHTML={{ __html: SERVICE_PAGE_CSS + EXTRA_CSS }} />
      <div className="rwart-col">
        <a href="/#services" className="rwart-back">
          ← All services
        </a>

        <h1 className="rwart-h1">Google Business Profile reinstatement help for Australian businesses</h1>

        <div className="rwart-short">
          Profile suspended? We check the likely reason for free. If you want help, we prepare your appeal for A$199, one time: a full rules check, the fixes to make, the papers to send and the appeal text. You send it from your own account. Nobody can promise Google will say yes.
        </div>

        <aside className="rwrs-stop" aria-label="Before you appeal">
          <p>Before you do anything, stop and check:</p>
          <ul>
            <li>Don't make a new profile for the same business.</li>
            <li>Don't keep editing the profile while you wait.</li>
            <li>Don't send the appeal until your business name and address match your papers.</li>
            <li>Don't send more than one appeal for the same problem.</li>
          </ul>
        </aside>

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
            <li><strong>Help with a second try:</strong> if Google refuses the first appeal, we help you find the new evidence and write the follow-up, at no extra cost.</li>
          </ul>
          <p>
            On our monthly Google profile care? Your first appeal is included free. See <a href="/google-business-profile">Google Business Profile management</a>.
          </p>

          <h2 id="which-australian-papers">Which Australian papers can prove my business is real?</h2>
          <p>
            Google accepts things like business registration, licences and utility bills. It doesn't name Australian papers, but these usually fit. The name and address on each one should match your profile.
          </p>
          <div className="rwrs-tablewrap">
            <table className="rwrs-table">
              <thead>
                <tr>
                  <th scope="col">Paper</th>
                  <th scope="col">What it shows</th>
                  <th scope="col">Common mistake</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ABN record (ABN Lookup)</td>
                  <td>Your business is registered</td>
                  <td>The name on the profile is different from the ABN record</td>
                </tr>
                <tr>
                  <td>Business name registration (ASIC)</td>
                  <td>The trading name you use</td>
                  <td>Using a name on Google that isn't registered or on your signage</td>
                </tr>
                <tr>
                  <td>Trade licence</td>
                  <td>You can legally do the work</td>
                  <td>An expired licence, or one in a different name</td>
                </tr>
                <tr>
                  <td>Utility bill or lease</td>
                  <td>Your business is at that address</td>
                  <td>A bill in your personal name, or at a different address</td>
                </tr>
                <tr>
                  <td>Photos of signage or a branded vehicle</td>
                  <td>The business exists in the real world</td>
                  <td>Signage that shows a different name from the profile</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="how-does-it-work">How does it work?</h2>
          <ol>
            <li><strong>Send us your business name</strong> and, if you can, a screenshot of the Appeals Tool page. Use the free audit form or WhatsApp.</li>
            <li><strong>Free check:</strong> we tell you the likely reason and whether an appeal makes sense.</li>
            <li><strong>If you want our help,</strong> you pay A$199 by bank transfer in AUD.</li>
            <li><strong>We send you</strong> the fixes, the papers list and the appeal text.</li>
            <li><strong>You make the fixes and send the appeal</strong> from the Google account that owns the profile. Only an owner or manager can appeal.</li>
            <li><strong>Google reviews it.</strong> Google says this can take up to 5 business days. Some take longer.</li>
          </ol>

          <h2 id="which-stage-are-you-at">Which stage are you at?</h2>
          <ul>
            <li><strong>You haven't appealed yet:</strong> this is the best time to get help, because your first appeal is your best chance.</li>
            <li><strong>Your first appeal was refused:</strong> Google only looks again if you send new evidence. The free check tells you what was missing and if another try makes sense.</li>
            <li><strong>Suspended after a video verification:</strong> the video often didn't show enough proof, like signage, tools or stock. If Google offers another video, record a clear one in one take. If not, appeal with matching papers.</li>
          </ul>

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
            If the status shows Not Approved, Google will only look again if you send new evidence that wasn't in the first appeal, like a utility bill you didn't send or a photo of your signage. We tell you honestly if we think another try has a real chance. If you paid for our appeal help, this second try is included.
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
