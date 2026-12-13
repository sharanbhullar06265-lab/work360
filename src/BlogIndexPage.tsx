import React, { useEffect } from "react";

const ARTICLE_CSS = `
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
.rwblog-col {
  max-width: 1080px;
}
.rwblog-lede {
  font-size: 18px;
  line-height: 1.65;
  color: var(--rw-mut);
  margin: -12px 0 40px;
  max-width: 640px;
}
.rwblog-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
  margin: 0;
  padding: 0;
  list-style: none;
}
@media (max-width: 767px) {
  .rwblog-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
  .rwblog-lede {
    font-size: 16.5px;
  }
}
.rwblog-grid > li {
  min-width: 0;
  margin: 0;
}
.rwblog-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--rw-cloud);
  border-radius: 20px;
  box-shadow: inset 0 0 0 1px var(--rw-fog);
  overflow: hidden;
  color: var(--rw-ink);
  text-decoration: none;
  transition: transform 0.25s ease;
}
.rwblog-card:hover {
  transform: translateY(-2px);
}
.rwblog-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  display: block;
  background: color-mix(in srgb, var(--rw-stone) 22%, transparent);
}
.rwblog-text {
  padding: 18px 20px 22px;
}
.rwblog-card .rwart-meta {
  margin: 0 0 12px;
}
.rwblog-title {
  font-family: "Funnel Display", "Inter", -apple-system, sans-serif;
  font-weight: 700;
  font-size: clamp(20px, 2vw, 24px);
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0 0 10px;
}
.rwblog-ex {
  font-size: 16px;
  line-height: 1.55;
  color: var(--rw-mut);
  margin: 0;
}
`;

type BlogPost = {
  href: string;
  kicker: string;
  date: string;
  read?: string;
  title: string;
  excerpt: string;
  img: string;
  alt: string;
};

// Newest first. Add every new blog or case study to the top of this list.
export const BLOG_POSTS: BlogPost[] = [
  {
    href: "/blog/seo-for-tradies-perth",
    kicker: "Local SEO",
    date: "Dec 14, 2026",
    read: "6 min read",
    title: "SEO for tradies in Perth: how to get more local jobs from Google",
    excerpt:
      "Service areas, job photos, honest reviews and simple service pages. Plain steps for Perth tradies, no lock-in tricks.",
    img: "/assets/blog-tradies-seo-640w.webp",
    alt: "SEO for tradies in Perth: how to get more local jobs from Google",
  },
  {
    href: "/blog/is-google-business-profile-free",
    kicker: "Google profile",
    date: "Dec 11, 2026",
    read: "7 min read",
    title: "Is Google Business Profile free? What it really costs in Australia",
    excerpt:
      "Yes, it's free from Google. What does cost money, what Australian agencies charge, and how to spot scam calls about your listing.",
    img: "/assets/blog-gbp-free-640w.webp",
    alt: "Is Google Business Profile free? What it really costs in Australia",
  },
  {
    href: "/case-studies/west-road-farm",
    kicker: "Case study",
    date: "Nov 25, 2026",
    title: "West Road Farm, Swan Valley: Google profile views from 49 to 1,653",
    excerpt:
      "How a Swan Valley farm stall went from 49 Google profile views in June to 1,653 in September 2026. Real reports, honest notes.",
    img: "/assets/case-farm-stall-512w.webp",
    alt: "West Road Farm stall in the Swan Valley",
  },
  {
    href: "/blog/google-business-profile-suspended",
    kicker: "Google profile",
    date: "Nov 22, 2026",
    read: "6 min read",
    title: "Google Business Profile suspended? How to get it back",
    excerpt:
      "Your profile vanished from Google? Don't make a new one. What to check, which Australian papers to send, and how to appeal once.",
    img: "/assets/blog-gbp-suspended-640w.webp",
    alt: "Google Business Profile suspended? How to get it back",
  },
  {
    href: "/blog/local-seo-perth",
    kicker: "SEO",
    date: "Oct 31, 2026",
    read: "4 min read",
    title: "Local SEO in Perth: what still moves the Google map pack",
    excerpt:
      "What Google looks at for the map pack, with real numbers from a Perth farm stall.",
    img: "/assets/urlaubstracker-ZXgGLpUF8cg-unsplash-640w.webp",
    alt: "Local SEO in Perth",
  },
  {
    href: "/blog/facebook-ads-small-business",
    kicker: "Paid ads",
    date: "Oct 31, 2026",
    read: "4 min read",
    title: "ROAS is not profit: what to check in your Facebook ads",
    excerpt:
      "A 6x return on ad spend can still lose money. How to check if your Facebook and Instagram ads really make a profit.",
    img: "https://framerusercontent.com/images/NtmyAnUBIcfQXkgdgwQGB2dIVY.webp?scale-down-to=1024",
    alt: "Facebook ads for small business",
  },
  {
    href: "/blog/instagram-reels-small-business",
    kicker: "Social media",
    date: "Oct 31, 2026",
    read: "4 min read",
    title: "Reels that sell: the 3-second rule for small businesses",
    excerpt:
      "How to start a Reel so people keep watching, with a plan you can film on your phone.",
    img: "https://framerusercontent.com/images/87wKn5rFSjsCMUA9My0OUYJ4dM.webp?scale-down-to=1024",
    alt: "Instagram Reels for small business",
  },
];

export default function BlogIndexPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      (window as any).__ltLenis?.scrollTo?.(0, { immediate: true, force: true });
    } catch {}
  }, []);

  return (
    <section className="rw rwart">
      <style dangerouslySetInnerHTML={{ __html: ARTICLE_CSS }} />
      <div className="rwart-col rwblog-col">
        <a href="/" className="rwart-back">
          ← Home
        </a>

        <h1 className="rwart-h1">Marketing tips for Australian small businesses</h1>

        <p className="rwblog-lede">
          Plain-English guides on Google Business Profile, local SEO, social media and ads, written for small businesses in Perth and across Australia.
        </p>

        <ul className="rwblog-grid">
          {BLOG_POSTS.map((post) => (
            <li key={post.href}>
              <a href={post.href} className="rwblog-card">
                <img
                  className="rwblog-img"
                  src={post.img}
                  alt={post.alt}
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={400}
                />
                <div className="rwblog-text">
                  <p className="rwart-meta">
                    <span className="rwart-kick">{post.kicker.toUpperCase()}</span>
                    <span>{post.date.toUpperCase()}</span>
                    {post.read ? <span className="rwart-read">{post.read.toUpperCase()}</span> : null}
                  </p>
                  <h2 className="rwblog-title">{post.title}</h2>
                  <p className="rwblog-ex">{post.excerpt}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
