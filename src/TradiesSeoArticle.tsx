import React, { useEffect } from "react";
import { ARTICLE_CSS } from "./GbpFreeArticle";
import { TRADIES_SEO_FAQ } from "./tradiesSeoFaq";

// Blog 05: /blog/seo-for-tradies-perth. From claude/blog-05-seo-tradies-perth-draft.md v3.2,
// humanizer pass 13 Dec 2026. No tradie client yet, so no claimed tradie results.

const BtnArrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function TradiesSeoArticle() {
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
          <span className="rwart-kick">LOCAL SEO</span>
          <span>DEC 14, 2026</span>
          <span className="rwart-read">6 MIN READ</span>
        </p>

        <h1 className="rwart-h1">SEO for Tradies in Perth: How to Get More Local Jobs From Google</h1>

        <div className="rwart-body">
          <div className="rwart-short">
            Short answer: Most tradie jobs start with someone typing a job and a suburb into Google, like "plumber Joondalup" or "electrician near me". SEO for tradies means making it easy for Google to see what jobs you do and which suburbs you cover, then giving people a reason to call you first.
          </div>

          <nav className="rwart-toc" aria-label="In this article">
            <p className="rwart-toc-label">In this article</p>
            <ul>
              <li><a href="#what-does-seo-mean-for-a-tradie">What does SEO mean for a tradie?</a></li>
              <li><a href="#why-the-same-tradies-show-up">Why do the same few tradies always show up on Google Maps?</a></li>
              <li><a href="#step-1-google-business-profile">Step 1: Set up your Google Business Profile properly</a></li>
              <li><a href="#step-2-job-photos">Step 2: Post photos of real jobs</a></li>
              <li><a href="#step-3-reviews">Step 3: Ask for reviews the right way</a></li>
              <li><a href="#step-4-service-pages">Step 4: Give each main service its own page</a></li>
              <li><a href="#lead-sites">Should you pay for lead sites like hipages or Oneflare?</a></li>
              <li><a href="#how-long-does-seo-take">How long does SEO take for a tradie?</a></li>
              <li><a href="#seo-scams">Which SEO offers should you avoid?</a></li>
              <li><a href="#questions-tradies-ask">Questions tradies ask</a></li>
            </ul>
          </nav>

          <h2 id="what-does-seo-mean-for-a-tradie">What does SEO mean for a tradie?</h2>
          <p>
            SEO (search engine optimisation) means showing up when people search. For a tradie, two places matter most:
          </p>
          <ol>
            <li>The map results, the businesses with a map pin near the top of Google. These come from your Google Business Profile.</li>
            <li>The normal results below the map. These come from your website.</li>
          </ol>
          <p>
            Aim to show up for the jobs you want, in the suburbs you actually drive to. Being first for everything isn't the goal.
          </p>

          <h2 id="why-the-same-tradies-show-up">Why do the same few tradies always show up on Google Maps?</h2>
          <p>
            Google says local results are mainly based on three things: relevance (how well your profile matches the search), distance (how far you are from the person searching or the area they typed) and prominence (how well known and trusted your business is). Reviews, both how many and how good, are part of prominence. You can read this on <a href="https://support.google.com/business/answer/7091" {...EXT}>Google's local ranking help page</a>.
          </p>
          <p>
            You can't change where your yard is. You can work on relevance and prominence, and the steps below are about those two.
          </p>

          <h2 id="step-1-google-business-profile">Step 1: Set up your Google Business Profile properly</h2>
          <p>
            Your Google Business Profile is free. If you work from home and go to your customers, you can hide your home address and show a service area instead.
          </p>
          <ul>
            <li>Pick the right main category: "Electrician", not "Contractor". Your main category is one of the most important choices on your profile, so pick the one that best describes your main work.</li>
            <li>Add your service area. List the suburbs you really go to. Don't add all of Perth if you won't drive to Mandurah.</li>
            <li>Add every service as its own item, like "Switchboard upgrade", "Ceiling fan install" or "Safety switch testing". People search these exact words.</li>
            <li>If your trade needs a licence in WA, put the licence number in your business description. Customers can check it, and it shows you're the real deal.</li>
            <li>Use your real business name. Extra words like "Best Electrician Perth" in the name can get a profile suspended.</li>
          </ul>
          <p>
            Wondering about cost? See <a href="/blog/is-google-business-profile-free">what a Google Business Profile really costs</a>. The profile itself is free.
          </p>

          <h2 id="step-2-job-photos">Step 2: Post photos of real jobs</h2>
          <p>
            Photos from your phone beat stock photos. After each job, take two or three clear photos: before, after, and you or your ute on site.
          </p>
          <p>
            Upload them to your profile with a short note, like "New switchboard in Baldivis". Customers can see you're active and that you really work in that suburb.
          </p>

          <h2 id="step-3-reviews">Step 3: Ask for reviews the right way</h2>
          <p>
            Reviews help customers trust you, and they're part of how Google judges prominence. Ask every customer for an honest review, right after the job.
          </p>
          <p>
            Make it easy and send the review link by text. You could write: "Thanks for having me out. If you have a minute, an honest Google review would really help a small business like mine."
          </p>
          <p>A few rules to know:</p>
          <ul>
            <li>Don't tell customers what to write. <a href="https://support.google.com/contributionpolicy/answer/7400114" {...EXT}>Google's rules</a> say businesses shouldn't ask for reviews with specific content, like a staff member's name. Let customers use their own words.</li>
            <li>Google doesn't allow reviews given in return for anything, like a discount, a gift or money. It also doesn't allow asking only the customers you think will leave good reviews.</li>
            <li>The <a href="https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services" {...EXT}>ACCC</a> (Australia's consumer watchdog) warns that offering rewards for positive reviews can mislead people and break the law.</li>
          </ul>
          <p>Reply to every review, good or bad, in a calm and short way.</p>

          <aside className="rwart-mid" aria-label="Free check">
            <p className="rwart-mid-h">Not sure your profile is set up right?</p>
            <p>Send us your business name and we'll tell you what to fix first, free.</p>
            <p><a href="/#free-audit">Get a free check &rarr;</a></p>
          </aside>

          <h2 id="step-4-service-pages">Step 4: Give each main service its own page</h2>
          <p>
            If you have a website, make one page for each main job you want more of. A page called "Hot water system replacement in Perth" will usually match searches far better than one page that lists everything.
          </p>
          <p>Each page should cover:</p>
          <ul>
            <li>What the job is and who it's for</li>
            <li>The suburbs you cover for it</li>
            <li>A rough price range or "from" price, if you can</li>
            <li>Real photos of that job</li>
            <li>How to get a quote</li>
          </ul>
          <p>
            No website yet? Your Google profile can still bring calls on its own. A simple website gives Google more to go on.
          </p>

          <h2 id="lead-sites">Should you pay for lead sites like hipages or Oneflare?</h2>
          <p>
            Lead sites can bring work, but you usually pay for leads, and other tradies may get the same job request.
          </p>
          <p>
            Your Google Business Profile works differently. It's free to use, there's no fee per lead, and people who find you there contact you directly. Many tradies use both: lead sites to fill quiet weeks, and their Google profile as a steady, low-cost source of enquiries.
          </p>

          <h2 id="how-long-does-seo-take">How long does SEO take for a tradie?</h2>
          <p>
            There's no fixed timeline. Profile fixes can start to help within weeks. A website page often takes a few months to climb, depending on how many other tradies target the same job and suburb. Anyone who promises first place on Google is guessing.
          </p>

          <h2 id="seo-scams">Which SEO offers should you avoid?</h2>
          <ul>
            <li>Calls saying your Google listing will be removed unless you pay. Google says it won't ask you to pay to keep your profile.</li>
            <li>Guaranteed "number one on Google" offers.</li>
            <li>12-month lock-in contracts for work you can't see.</li>
            <li>Fake reviews "as a bonus".</li>
          </ul>
          <p>
            If your profile has already been suspended, read <a href="/blog/google-business-profile-suspended">what to do when your Google Business Profile is suspended</a>.
          </p>

          <h2 id="questions-tradies-ask">Questions tradies ask</h2>
          {TRADIES_SEO_FAQ.map((item) => (
            <p key={item.question}>
              <strong className="rwart-faq-q">{item.question}</strong>
              {item.answer}
              {item.question === "Can someone else do this for me?" ? (
                <>
                  {" "}See <a href="/local-seo">local SEO services for small businesses in Perth</a>.
                </>
              ) : null}
            </p>
          ))}

          <h2 id="next-step">What should you do first?</h2>
          <p>
            Start with your Google Business Profile this week: the right category, a real service area, every service listed, and five job photos. If you want a second pair of eyes, ask us for a free check. You can also see how we set up and look after <a href="/google-business-profile">Google Business Profiles</a>.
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
                <a href="/local-seo">Local SEO services for small businesses in Perth</a>
              </li>
              <li>
                <a href="/blog/is-google-business-profile-free">Is Google Business Profile free? What it really costs</a>
              </li>
              <li>
                <a href="/case-studies/west-road-farm">West Road Farm case study: Google profile views from 49 to 1,653</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
