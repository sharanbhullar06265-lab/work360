/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { CmsBridge, CMS_ROWS } from "./cmsData";
import LocalSeoPerthArticle from "./LocalSeoPerthArticle";
import InstagramReelsArticle from "./InstagramReelsArticle";
import FacebookAdsArticle from "./FacebookAdsArticle";
import GbpSuspendedArticle from "./GbpSuspendedArticle";
import GbpFreeArticle from "./GbpFreeArticle";
import TradiesSeoArticle from "./TradiesSeoArticle";
import { TRADIES_SEO_FAQ } from "./tradiesSeoFaq";
import BlogIndexPage from "./BlogIndexPage";
import WestRoadFarmCaseStudy from "./WestRoadFarmCaseStudy";
import RwWhoWeHelp from "./RwWhoWeHelp";
import { GBP_SUSPENDED_FAQ } from "./gbpSuspendedFaq";
import { GBP_FREE_FAQ } from "./gbpFreeFaq";
import GoogleBusinessProfilePage from "./GoogleBusinessProfilePage";
import { GBP_FAQ_ITEMS } from "./gbpFaq";
import LocalSeoPage from "./LocalSeoPage";
import SocialMediaManagementPage from "./SocialMediaManagementPage";
import { PrivacyPolicyPage, TermsConditionsPage, RefundPolicyPage, NotFoundPage } from "./LegalPages";
import { AboutPage, ContactPage } from "./AboutContactPages";
import GbpReinstatementPage from "./GbpReinstatementPage";
import { REINSTATEMENT_FAQ_ITEMS } from "./reinstatementFaq";
import RwLoader from "./rw/RwLoader.jsx";
import RwHeader from "./rw/RwHeader.jsx";
import RwSmooth from "./rw/RwSmooth.jsx";
import RwHero from "./rw/RwHero.jsx";
import RwClients from "./rw/RwClients.jsx";
import RwIntro from "./rw/RwIntro.jsx";
import RwServices from "./rw/RwServices.jsx";
import RwWork from "./rw/RwWork.jsx";
import RwFunnel from "./rw/RwFunnel.jsx";
import RwNumbers from "./rw/RwNumbers.jsx";
import RwFeed from "./rw/RwFeed.jsx";
import RwReviews from "./rw/RwReviews.jsx";
import RwPricing from "./rw/RwPricing.jsx";
import RwFaq from "./rw/RwFaq.jsx";
import RwJournal from "./rw/RwJournal.jsx";
import RwCta from "./rw/RwCta.jsx";
import RwFooter from "./rw/RwFooter.jsx";
import RwContactFab from "./RwContactFab";

const THEME_TOKENS = {
  bone: "var(--token-9237d7aa-ae04-4663-8b83-ee7cccdc8605)",
  ink: "var(--token-45f6f621-43e5-4692-9e92-8cdf32153d42)",
  brass: "var(--token-c7a2760e-f616-4352-83dc-0c94bfe303e8)",
  pine: "var(--token-a7e52844-8ba1-418e-b1e2-04e4f47f2238)",
  fog: "var(--token-a86eb914-2cdf-4002-b215-1058b133418e)",
  stone: "var(--token-51259b5f-7a5c-47ce-a1f8-c0bff67d9863)",
  cloud: "var(--token-162a8ed2-d9cc-4e63-b409-eec78655849b)",
  night: "var(--token-23acf9e9-1a5b-4e7c-909d-51fc1ee8c0c1)",
  customFonts: false,
  displayFont: {
    fontFamily: '"Inter", "Inter Placeholder", sans-serif',
    fontStyle: "normal",
    fontWeight: 400,
  },
  bodyFont: {
    fontFamily: '"Inter", "Inter Placeholder", sans-serif',
    fontStyle: "normal",
    fontWeight: 400,
  },
  monoFont: {
    fontFamily: '"Fragment Mono", "Fragment Mono Placeholder", monospace',
    fontStyle: "normal",
    fontWeight: 400,
  },
};

export const SITE_ORIGIN = "https://work360agency.com";
export const LOGO_URL = `${SITE_ORIGIN}/assets/aistudio/IMG_8905-removebg-preview_601fd317.png`;
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/aistudio/Your_Brand._Our_Creative_Spark_4dc684be.png`;

const MONTH_MAP: Record<string, string> = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};

function getPostIsoDate(slug: string): string {
  const row = CMS_ROWS.find((r) => r["rw-row"] === "posts" && r.slug === slug);
  const raw = row?.f3?.trim() || "";
  const m = raw.match(/^([A-Za-z]{3})\s+(\d{1,2}),\s*(\d{4})$/);
  if (m) {
    const mm = MONTH_MAP[m[1].toLowerCase()] || "01";
    const dd = m[2].padStart(2, "0");
    return `${m[3]}-${mm}-${dd}`;
  }
  return "2026-10-31";
}

function makeBlogPostingJsonLd(opts: {
  headline: string;
  description: string;
  canonical: string;
  image: string;
  datePublished: string;
  inLanguage?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.headline,
    ...(opts.inLanguage ? { inLanguage: opts.inLanguage } : {}),
    description: opts.description,
    url: opts.canonical,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": opts.canonical,
    },
    image: opts.image,
    datePublished: opts.datePublished,
    author: {
      "@type": "Person",
      name: "Sharanpreet Singh",
    },
    publisher: {
      "@type": "Organization",
      name: "Work360Agency",
      url: SITE_ORIGIN,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
  };
}

function makeFaqPageJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

const HOME_FAQ_ITEMS = CMS_ROWS.filter((r) => r["rw-row"] === "faq").map((r) => ({
  question: r.f1 || "",
  answer: r.f2 || "",
}));

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogType: "website" | "article";
  lastmod?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const localSeoDate = getPostIsoDate("local-seo-perth");
const reelsDate = getPostIsoDate("instagram-reels-small-business");
const fbAdsDate = getPostIsoDate("facebook-ads-small-business");

export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    path: "/",
    title: "Digital Marketing Agency, Perth & Australia | Work360Agency",
    description:
      "Digital marketing for small businesses in Perth and across Australia. Google profile, local SEO, social media and ads, plain monthly reports and no lock-in.",
    canonical: `${SITE_ORIGIN}/`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-11",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Work360Agency",
        alternateName: ["Work360 Agency", "Work 360 Agency"],
        url: SITE_ORIGIN,
        logo: LOGO_URL,
        image: LOGO_URL,
        email: "hello@work360agency.com",
        founder: {
          "@type": "Person",
          name: "Sharanpreet Singh",
          sameAs: ["https://www.linkedin.com/in/sharanpreet-singh-069378440"],
        },
        description:
          "Digital marketing for small businesses in Perth and across Australia. Google profile, local SEO, social media and ads, plain monthly reports and no lock-in.",
        areaServed: ["Perth, Western Australia", "Australia"],
        sameAs: [
          "https://www.instagram.com/work360agency",
          "https://www.facebook.com/work360agency",
          "https://www.linkedin.com/company/work360agency",
          "https://www.trustpilot.com/review/work360agency.com",
          "https://clutch.co/profile/work360agency",
          "https://techbehemoths.com/company/work360agency",
          "https://www.sortlist.com/agency/work360agency",
        ],
      },
      makeFaqPageJsonLd(HOME_FAQ_ITEMS),
    ],
  },
  "/google-business-profile": {
    path: "/google-business-profile",
    title: "Google Business Profile Management Australia | From A$199/mo",
    description:
      "Get found on Google Maps. Google Business Profile setup A$299, monthly management A$199, no lock-in. For small businesses in Perth and across Australia.",
    canonical: `${SITE_ORIGIN}/google-business-profile`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-11",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Google Business Profile Setup and Management in Australia",
        serviceType: "Google Business Profile Management",
        description:
          "Get found on Google Maps. Google Business Profile setup for A$299 and monthly management for A$199. No lock-in. For small businesses in Perth and across Australia.",
        url: `${SITE_ORIGIN}/google-business-profile`,
        provider: {
          "@type": "Organization",
          name: "Work360Agency",
          url: SITE_ORIGIN,
        },
        areaServed: ["Perth, Western Australia", "Australia"],
        offers: [
          {
            "@type": "Offer",
            name: "Google Business Profile setup",
            price: "299",
            priceCurrency: "AUD",
          },
          {
            "@type": "Offer",
            name: "Google Business Profile monthly management",
            price: "199",
            priceCurrency: "AUD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "199",
              priceCurrency: "AUD",
              unitText: "MONTH",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Google Business Profile", item: `${SITE_ORIGIN}/google-business-profile` },
        ],
      },
      makeFaqPageJsonLd(GBP_FAQ_ITEMS),
    ],
  },
  "/google-business-profile-reinstatement": {
    path: "/google-business-profile-reinstatement",
    title: "Google Business Profile Reinstatement Help | Work360Agency",
    description:
      "Google Business Profile suspended? Free first check, then A$199 one-time appeal help: rules check, fixes, papers list and written appeal. No false promises.",
    canonical: `${SITE_ORIGIN}/google-business-profile-reinstatement`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-12",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Google Business Profile Reinstatement Help in Australia",
        serviceType: "Google Business Profile suspension appeal help",
        description:
          "Free first check of a suspended Google Business Profile, then appeal help for A$199 one time: a full rules check, a list of fixes, a list of papers, a written appeal and help with a second try if the first is refused. The owner sends the appeal. No guarantee of reinstatement.",
        url: `${SITE_ORIGIN}/google-business-profile-reinstatement`,
        provider: {
          "@type": "Organization",
          name: "Work360Agency",
          url: SITE_ORIGIN,
        },
        areaServed: ["Perth, Western Australia", "Australia"],
        offers: [
          {
            "@type": "Offer",
            name: "Suspended profile check",
            price: "0",
            priceCurrency: "AUD",
          },
          {
            "@type": "Offer",
            name: "Google Business Profile appeal help (one time)",
            price: "199",
            priceCurrency: "AUD",
          },
        ],
      },
      makeFaqPageJsonLd(REINSTATEMENT_FAQ_ITEMS),
    ],
  },
  "/local-seo": {
    path: "/local-seo",
    title: "Local SEO Agency for Perth Small Businesses | Work360Agency",
    description:
      "Local SEO for small businesses in Perth and across Australia. Website fixes, keyword map, Google profile updates, trusted links. From A$900/month, no lock-in.",
    canonical: `${SITE_ORIGIN}/local-seo`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-12",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Local SEO for small businesses in Perth and across Australia",
        description:
          "Local SEO for small businesses in Perth and across Australia. Website fixes, keyword map, Google profile updates and trusted links. From A$900 a month, no lock-in.",
        url: `${SITE_ORIGIN}/local-seo`,
        provider: {
          "@type": "Organization",
          name: "Work360Agency",
          url: SITE_ORIGIN,
        },
        areaServed: ["Perth, Western Australia", "Australia"],
      },
      makeFaqPageJsonLd([
        {
          question: "How long does SEO take?",
          answer: "Usually 3 to 6 months.",
        },
        {
          question: "Can you guarantee first place on Google?",
          answer: "No. Nobody can promise that honestly.",
        },
        {
          question: "Do I need a website?",
          answer: "It helps a lot. We can build one from A$999.",
        },
        {
          question: "What happens if I stop?",
          answer: "Your website and Google profile stay yours.",
        },
        {
          question: "How much does local SEO cost in Perth?",
          answer:
            "Our local SEO starts from A$900 a month, with no lock-in. If you only need your Google profile fixed, setup is A$299, then A$199 a month. Prices are in AUD with no GST added.",
        },
        {
          question: "Do I need a shopfront in Perth to show on Google Maps?",
          answer:
            "No. If you travel to your customers, like most tradies, you can hide your address and show the suburbs you serve. You do need to meet customers in person. Online-only businesses can't have a Google profile.",
        },
        {
          question: "How many suburb pages should my website have?",
          answer:
            "Only one for each area you really serve, and only if you have something real to say, like jobs you did there. Pages that just swap the suburb name can hurt you.",
        },
        {
          question: "Do you have an office in Perth?",
          answer:
            "No. We work remotely from Punjab, India, and do everything by email or WhatsApp. You always deal with the founder directly.",
        },
      ]),
    ],
  },
  "/social-media-management": {
    path: "/social-media-management",
    title: "Social Media Management Perth & Australia | Work360Agency",
    description:
      "Instagram, Facebook and LinkedIn management for small businesses in Perth and across Australia. 8 posts and 4 Reels a month. From A$900 a month, no lock-in.",
    canonical: `${SITE_ORIGIN}/social-media-management`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-17",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Social media management for small businesses in Perth and across Australia",
        description:
          "Instagram, Facebook and LinkedIn management for small businesses in Perth and across Australia. 8 posts and 4 Reels a month. From A$900 a month, no lock-in.",
        url: `${SITE_ORIGIN}/social-media-management`,
        provider: {
          "@type": "Organization",
          name: "Work360Agency",
          url: SITE_ORIGIN,
        },
        areaServed: ["Perth, Western Australia", "Australia"],
      },
      makeFaqPageJsonLd([
        {
          question: "Which platforms do you manage?",
          answer: "Instagram, Facebook and LinkedIn.",
        },
        {
          question: "Do I approve posts?",
          answer: "Yes. Nothing goes live without your OK.",
        },
        {
          question: "Can you run ads too?",
          answer: "Yes, in the Growth plan.",
        },
        {
          question: "Who owns my pages?",
          answer: "You do. We are added as partners.",
        },
      ]),
    ],
  },
  "/blog": {
    path: "/blog",
    title: "Small Business Marketing Blog for Australia | Work360Agency",
    description:
      "Plain-English guides on Google Business Profile, local SEO, social media and ads for small businesses in Perth and across Australia.",
    canonical: `${SITE_ORIGIN}/blog`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-11",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Work360Agency blog",
        description:
          "Plain-English guides on Google Business Profile, local SEO, social media and ads for small businesses in Perth and across Australia.",
        url: `${SITE_ORIGIN}/blog`,
        inLanguage: "en-AU",
        publisher: {
          "@type": "Organization",
          name: "Work360Agency",
          url: SITE_ORIGIN,
        },
      },
    ],
  },
  "/blog/local-seo-perth": {
    path: "/blog/local-seo-perth",
    title: "Local SEO in Perth: how to show up on Google Maps",
    description:
      "A simple guide for Perth small businesses: what Google looks at for the map pack, with real profile numbers from a Perth farm stall.",
    canonical: `${SITE_ORIGIN}/blog/local-seo-perth`,
    ogImage: `${SITE_ORIGIN}/assets/urlaubstracker-ZXgGLpUF8cg-unsplash.jpg`,
    ogType: "article",
    lastmod: "2026-12-11",
    jsonLd: [
      makeBlogPostingJsonLd({
        headline: "Local SEO in Perth: what still moves the Google map pack",
        description:
          "A simple guide for Perth small businesses: what Google looks at for the map pack, with real profile numbers from a Perth farm stall.",
        canonical: `${SITE_ORIGIN}/blog/local-seo-perth`,
        image: `${SITE_ORIGIN}/assets/urlaubstracker-ZXgGLpUF8cg-unsplash.jpg`,
        datePublished: localSeoDate,
      }),
      makeFaqPageJsonLd([
        {
          question: "Is local SEO different from normal SEO?",
          answer:
            "Normal SEO is about ranking your website in the list of results. Local SEO is about showing up on Google Maps and in the map pack for people near you. For local SEO, your Google Business Profile matters most.",
        },
        {
          question: "Do I need a website for local SEO?",
          answer:
            "You can show up on Google Maps without one. A website helps Google understand your business and gives customers somewhere to go after they find you.",
        },
        {
          question: "Can I pay Google to rank higher on the map?",
          answer:
            "You can run Google Ads that appear above the map, marked as sponsored. The normal map results can't be bought.",
        },
      ]),
    ],
  },
  "/blog/instagram-reels-small-business": {
    path: "/blog/instagram-reels-small-business",
    title: "Instagram Reels for small business: the 3-second rule",
    description:
      "How to start an Instagram Reel so people keep watching. A simple plan for small businesses in Australia that you can film on your phone.",
    canonical: `${SITE_ORIGIN}/blog/instagram-reels-small-business`,
    ogImage: "https://framerusercontent.com/images/87wKn5rFSjsCMUA9My0OUYJ4dM.webp?width=1900&height=1200",
    ogType: "article",
    lastmod: "2026-12-11",
    jsonLd: [
      makeBlogPostingJsonLd({
        headline: "Reels that sell: the 3-second rule for small businesses",
        description:
          "How to start an Instagram Reel so people keep watching. A simple plan for small businesses in Australia that you can film on your phone.",
        canonical: `${SITE_ORIGIN}/blog/instagram-reels-small-business`,
        image: "https://framerusercontent.com/images/87wKn5rFSjsCMUA9My0OUYJ4dM.webp?width=1900&height=1200",
        datePublished: reelsDate,
      }),
      makeFaqPageJsonLd([
        {
          question: "Do I need to show my face in Reels?",
          answer:
            "It helps people trust you, but it's not a must. Hands at work, your products and your shop can carry a Reel well, as long as the hook is strong.",
        },
        {
          question: "Should I use trending audio?",
          answer:
            "It can help, but don't build a Reel around a song that has nothing to do with your business. A clear hook and useful content matter more.",
        },
        {
          question: "Do Reels work for very small local businesses?",
          answer:
            "Yes. Your audience is the people near you, so you don't need millions of views. A few hundred views from locals can bring real customers through the door.",
        },
      ]),
    ],
  },
  "/blog/facebook-ads-small-business": {
    path: "/blog/facebook-ads-small-business",
    title: "Facebook ads for small business in Australia: ROAS vs profit",
    description:
      "A 6x return on ad spend can still lose money. How Australian small businesses can check if their Facebook and Instagram ads really make a profit.",
    canonical: `${SITE_ORIGIN}/blog/facebook-ads-small-business`,
    ogImage: "https://framerusercontent.com/images/NtmyAnUBIcfQXkgdgwQGB2dIVY.webp?width=2000&height=1333",
    ogType: "article",
    lastmod: "2026-12-11",
    jsonLd: [
      makeBlogPostingJsonLd({
        headline: "ROAS is not profit: what to check in your Facebook ads",
        description:
          "A 6x return on ad spend can still lose money. How Australian small businesses can check if their Facebook and Instagram ads really make a profit.",
        canonical: `${SITE_ORIGIN}/blog/facebook-ads-small-business`,
        image: "https://framerusercontent.com/images/NtmyAnUBIcfQXkgdgwQGB2dIVY.webp?width=2000&height=1333",
        datePublished: fbAdsDate,
      }),
      makeFaqPageJsonLd([
        {
          question: "How much should a small business spend on Facebook ads?",
          answer:
            "Start with an amount you are happy to test for a month, often $10 to $20 a day for a local business. Increase it only when the cost per customer is below what a customer is worth to you.",
        },
        {
          question: "Is ad spend paid to the agency?",
          answer:
            "With us, no. Ad spend is paid straight to Meta or Google from your own account, and you always own the ad account and its data.",
        },
        {
          question: "Are Facebook ads or Google ads better?",
          answer:
            "They do different jobs. Google ads reach people who are already searching for what you sell. Facebook and Instagram ads reach people who might want it but aren't searching yet. Many local businesses use both.",
        },
      ]),
    ],
  },
  "/blog/google-business-profile-suspended": {
    path: "/blog/google-business-profile-suspended",
    title: "Google Business Profile Suspended in Australia? Get It Back",
    description:
      "Google Business Profile suspended? Learn why it happens, what to check before you appeal, which Australian papers to send, and how to get it back safely.",
    canonical: `${SITE_ORIGIN}/blog/google-business-profile-suspended`,
    ogImage: `${SITE_ORIGIN}/assets/og/og-gbp-suspended.jpg`,
    ogType: "article",
    lastmod: "2026-12-11",
    jsonLd: [
      makeBlogPostingJsonLd({
        headline: "Google Business Profile Suspended in Australia? How to Get It Back",
        description:
          "Google Business Profile suspended? Learn why it happens, what to check before you appeal, which Australian papers to send, and how to get it back safely.",
        canonical: `${SITE_ORIGIN}/blog/google-business-profile-suspended`,
        image: `${SITE_ORIGIN}/assets/og/og-gbp-suspended.jpg`,
        datePublished: "2026-11-22",
      }),
      makeFaqPageJsonLd(GBP_SUSPENDED_FAQ),
    ],
  },
  "/blog/seo-for-tradies-perth": {
    path: "/blog/seo-for-tradies-perth",
    title: "SEO for Tradies in Perth: Get More Local Jobs From Google",
    description:
      "How Perth tradies can get more calls from Google: service areas, job photos, reviews and simple service pages. Plain steps, no lock-in tricks.",
    canonical: `${SITE_ORIGIN}/blog/seo-for-tradies-perth`,
    ogImage: `${SITE_ORIGIN}/assets/og/og-tradies-seo.jpg`,
    ogType: "article",
    lastmod: "2026-12-14",
    jsonLd: [
      makeBlogPostingJsonLd({
        headline: "SEO for Tradies in Perth: How to Get More Local Jobs From Google",
        description:
          "How Perth tradies can get more calls from Google: service areas, job photos, reviews and simple service pages. Plain steps, no lock-in tricks.",
        canonical: `${SITE_ORIGIN}/blog/seo-for-tradies-perth`,
        image: `${SITE_ORIGIN}/assets/og/og-tradies-seo.jpg`,
        datePublished: "2026-12-14",
        inLanguage: "en-AU",
      }),
      makeFaqPageJsonLd(TRADIES_SEO_FAQ),
    ],
  },
  "/blog/is-google-business-profile-free": {
    path: "/blog/is-google-business-profile-free",
    title: "Is Google Business Profile Free? Real Costs in Australia",
    description:
      "Yes, Google Business Profile is free. See what really costs money in Australia, what agencies charge, and how to spot scam calls about your listing.",
    canonical: `${SITE_ORIGIN}/blog/is-google-business-profile-free`,
    ogImage: `${SITE_ORIGIN}/assets/og/og-gbp-free.jpg`,
    ogType: "article",
    lastmod: "2026-12-11",
    jsonLd: [
      makeBlogPostingJsonLd({
        headline: "Is Google Business Profile Free? What It Really Costs in Australia",
        description:
          "Yes, Google Business Profile is free. See what really costs money in Australia, what agencies charge, and how to spot scam calls about your listing.",
        canonical: `${SITE_ORIGIN}/blog/is-google-business-profile-free`,
        image: `${SITE_ORIGIN}/assets/og/og-gbp-free.jpg`,
        datePublished: "2026-12-11",
        inLanguage: "en-AU",
      }),
      makeFaqPageJsonLd(GBP_FREE_FAQ),
    ],
  },
  "/case-studies/west-road-farm": {
    path: "/case-studies/west-road-farm",
    title: "West Road Farm Case Study: Google Profile Growth | Work360Agency",
    description:
      "How a Swan Valley farm stall grew from 49 Google profile views in June to 1,653 in September 2026 with organic marketing. Real reports, honest notes.",
    canonical: `${SITE_ORIGIN}/case-studies/west-road-farm`,
    ogImage: `${SITE_ORIGIN}/assets/og/og-west-road-farm.jpg`,
    ogType: "article",
    lastmod: "2026-12-13",
    jsonLd: [
      makeBlogPostingJsonLd({
        headline: "West Road Farm, Swan Valley: Google Profile Views from 49 to 1,653",
        description:
          "How a Swan Valley farm stall grew from 49 Google profile views in June to 1,653 in September 2026 with organic marketing. Real reports, honest notes.",
        canonical: `${SITE_ORIGIN}/case-studies/west-road-farm`,
        image: `${SITE_ORIGIN}/assets/og/og-west-road-farm.jpg`,
        datePublished: "2026-11-25",
      }),
    ],
  },
  "/about": {
    path: "/about",
    title: "About Work360Agency | Founder-Led Digital Marketing",
    description: "Meet Sharanpreet Singh, founder of Work360Agency. A founder-led, remote agency helping Australian small businesses with Google, local SEO and social media.",
    canonical: `${SITE_ORIGIN}/about`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-12",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About Work360Agency",
        url: `${SITE_ORIGIN}/about`,
        inLanguage: "en-AU",
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        mainEntity: {
          "@type": "Person",
          "@id": `${SITE_ORIGIN}/#founder`,
          name: "Sharanpreet Singh",
          jobTitle: "Founder",
          url: `${SITE_ORIGIN}/about`,
          image: `${SITE_ORIGIN}/assets/founder-sharanpreet-800.webp`,
          worksFor: { "@id": `${SITE_ORIGIN}/#organization` },
          homeLocation: { "@type": "Place", name: "Ferozepur, Punjab, India" },
          knowsAbout: ["Google Business Profile", "Local SEO", "Social media marketing", "Digital marketing"],
          sameAs: ["https://www.linkedin.com/in/sharanpreet-singh-069378440"],
        },
      },
    ],
  },
  "/contact": {
    path: "/contact",
    title: "Contact Work360Agency | WhatsApp & Email",
    description: "Contact Work360Agency on WhatsApp or email. We reply within 24 hours and work every day from 1:30 PM to 6:30 PM Perth time. Ask for a free audit.",
    canonical: `${SITE_ORIGIN}/contact`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-12",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact Work360Agency",
        url: `${SITE_ORIGIN}/contact`,
        inLanguage: "en-AU",
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        mainEntity: {
          "@type": "Organization",
          "@id": `${SITE_ORIGIN}/#organization`,
          name: "Work360Agency",
          url: SITE_ORIGIN,
          email: "hello@work360agency.com",
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "customer service",
              email: "hello@work360agency.com",
              url: "https://wa.me/918872717771",
              areaServed: "AU",
              availableLanguage: "English",
            },
          ],
        },
      },
    ],
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Policy | Work360Agency",
    description: "How Work360Agency collects, uses and protects your information, which tools we use, and how to ask us to see, change or delete your data.",
    canonical: `${SITE_ORIGIN}/privacy`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-11",
  },
  "/terms": {
    path: "/terms",
    title: "Terms & Conditions | Work360Agency",
    description: "The terms for using the Work360Agency website and services: how we work, payment in AUD, 30 days notice to cancel, and ad accounts that stay yours.",
    canonical: `${SITE_ORIGIN}/terms`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-12-11",
  },
  "/refunds": {
    path: "/refunds",
    title: "Refund Policy | Work360Agency",
    description: "When Work360Agency gives refunds for monthly services and one-off projects, how to ask for one, and how long it takes. Plain English, no fine print.",
    canonical: `${SITE_ORIGIN}/refunds`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    lastmod: "2026-11-20",
  },
};

// ---- Schema extras (12 Dec 2026): one Organization/Person entity graph by @id, breadcrumbs on
// every inner page, dateModified + author details on articles, AUD offers on service pages.
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const FOUNDER_ID = `${SITE_ORIGIN}/#founder`;
const FOUNDER_SAME_AS = ["https://www.linkedin.com/in/sharanpreet-singh-069378440"];
const ORG_REF = { "@type": "Organization", "@id": ORG_ID, name: "Work360Agency", url: SITE_ORIGIN };
const FOUNDER_REF = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: "Sharanpreet Singh",
  url: `${SITE_ORIGIN}/about`,
  sameAs: FOUNDER_SAME_AS,
};
const BREADCRUMB_NAMES: Record<string, string> = {
  "/google-business-profile": "Google Business Profile",
  "/google-business-profile-reinstatement": "Google Business Profile reinstatement help",
  "/local-seo": "Local SEO",
  "/social-media-management": "Social Media Management",
  "/blog": "Blog",
  "/case-studies/west-road-farm": "West Road Farm case study",
  "/privacy": "Privacy Policy",
  "/terms": "Terms & Conditions",
  "/refunds": "Refund Policy",
  "/about": "About",
  "/contact": "Contact",
};
const MONTHLY_OFFER_900 = (name: string) => ({
  "@type": "Offer",
  name,
  price: "900",
  priceCurrency: "AUD",
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: "900",
    priceCurrency: "AUD",
    unitText: "MONTH",
  },
});

function crumbName(path: string, meta: RouteMeta): string {
  if (BREADCRUMB_NAMES[path]) return BREADCRUMB_NAMES[path];
  return meta.title.split(" | ")[0].split(": ")[0].trim();
}

(function enhanceSchema() {
  for (const [path, meta] of Object.entries(ROUTE_META)) {
    const list = meta.jsonLd ? (Array.isArray(meta.jsonLd) ? meta.jsonLd : [meta.jsonLd]) : [];
    for (const node of list as Array<Record<string, any>>) {
      const t = node["@type"];
      if (path === "/" && t === "Organization") {
        node["@id"] = ORG_ID;
        node.founder = { ...FOUNDER_REF };
        continue;
      }
      if (node.provider && node.provider["@type"] === "Organization") node.provider = { ...ORG_REF };
      if (node.publisher && node.publisher["@type"] === "Organization") {
        node.publisher = { ...ORG_REF, ...(node.publisher.logo ? { logo: node.publisher.logo } : {}) };
      }
      if (t === "BlogPosting") {
        if (path.startsWith("/case-studies/")) node["@type"] = "Article";
        if (meta.lastmod) node.dateModified = meta.lastmod;
        node.author = { ...FOUNDER_REF };
      }
      if (t === "Service" && !node.offers) {
        if (path === "/local-seo") node.offers = [MONTHLY_OFFER_900("Local SEO, monthly (from)")];
        if (path === "/social-media-management") node.offers = [MONTHLY_OFFER_900("Social media management, monthly (from)")];
      }
    }
    if (path !== "/" && !list.some((n: any) => n["@type"] === "BreadcrumbList")) {
      const items: Array<Record<string, unknown>> = [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
      ];
      if (path.startsWith("/blog/")) {
        items.push({ "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_ORIGIN}/blog` });
      }
      items.push({ "@type": "ListItem", position: items.length + 1, name: crumbName(path, meta), item: meta.canonical });
      list.push({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items });
    }
    if (list.length) meta.jsonLd = list as Record<string, unknown>[];
  }
  const home = ROUTE_META["/"];
  const homeList = home.jsonLd as Record<string, unknown>[];
  if (!homeList.some((n: any) => n["@type"] === "WebSite")) {
    homeList.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      name: "Work360Agency",
      url: `${SITE_ORIGIN}/`,
      inLanguage: "en-AU",
      publisher: { "@id": ORG_ID },
    });
  }
})();

export const NOT_FOUND_META: RouteMeta = {
  path: "/404",
  title: "Page not found | Work360Agency",
  description: "Sorry, we can't find that page. The link may be old or typed wrong.",
  canonical: `${SITE_ORIGIN}/404`,
  ogImage: DEFAULT_OG_IMAGE,
  ogType: "website",
  noindex: true,
};

export const normalizePath = (p: string) =>
  p
    .split(/[?#]/)[0]
    .replace(/\/index\.html$/i, "")
    .replace(/\.html$/i, "")
    .replace(/\/+$/, "") || "/";

const BLOG_ARTICLE_PATHS = new Set([
  "/google-business-profile",
  "/local-seo",
  "/social-media-management",
  "/blog",
  "/blog/local-seo-perth",
  "/blog/instagram-reels-small-business",
  "/blog/facebook-ads-small-business",
  "/blog/google-business-profile-suspended",
  "/blog/is-google-business-profile-free",
  "/blog/seo-for-tradies-perth",
  "/case-studies/west-road-farm",
  "/privacy",
  "/terms",
  "/refunds",
  "/about",
  "/contact",
  "/google-business-profile-reinstatement",
]);

export default function App({ initialPath }: { initialPath?: string }) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(
      initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/")
    )
  );
  const [pendingScrollId, setPendingScrollId] = useState<string>(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      return window.location.hash.replace(/^#/, "");
    }
    return "";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const rawPath = window.location.pathname;
      const clean = normalizePath(rawPath);
      if (rawPath !== clean && ROUTE_META[clean]) {
        try {
          window.history.replaceState(null, "", `${clean}${window.location.search}${window.location.hash}`);
        } catch {}
      }
    }

    const meta = ROUTE_META[currentPath] || NOT_FOUND_META;
    document.title = meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.description);

    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) ogType.setAttribute("content", meta.ogType);

    let ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", meta.canonical);

    let ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement | null;
    if (!ogImage) {
      ogImage = document.createElement("meta");
      ogImage.setAttribute("property", "og:image");
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute("content", meta.ogImage);

    const allCanonicals = document.querySelectorAll('link[rel="canonical"]');
    let canonical = allCanonicals[0] as HTMLLinkElement | undefined;
    for (let i = 1; i < allCanonicals.length; i++) {
      allCanonicals[i].remove();
    }
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", meta.canonical);

    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (meta.noindex) {
      if (!robotsMeta) {
        robotsMeta = document.createElement("meta");
        robotsMeta.setAttribute("name", "robots");
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute("content", "noindex");
    } else if (robotsMeta) {
      robotsMeta.remove();
    }

    const existingJsonLd = document.querySelectorAll('script[data-rw-jsonld="true"], script#rw-jsonld');
    existingJsonLd.forEach((el) => el.remove());
    if (meta.jsonLd) {
      const items = Array.isArray(meta.jsonLd) ? meta.jsonLd : [meta.jsonLd];
      for (const item of items) {
        const scriptEl = document.createElement("script");
        scriptEl.setAttribute("data-rw-jsonld", "true");
        scriptEl.type = "application/ld+json";
        scriptEl.textContent = JSON.stringify(item);
        document.head.appendChild(scriptEl);
      }
    }
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      const hash = window.location.hash.replace(/^#/, "");
      if (nextPath === "/" && hash) {
        setPendingScrollId(hash);
      } else if (BLOG_ARTICLE_PATHS.has(nextPath)) {
        window.scrollTo(0, 0);
        try {
          (window as any).__ltLenis?.scrollTo?.(0, { immediate: true, force: true });
        } catch {}
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (currentPath !== "/" || !pendingScrollId) return;
    const targetId = pendingScrollId;
    setPendingScrollId("");
    const timer = window.setTimeout(() => {
      try {
        document.documentElement.style.overflow = "";
        (window as any).__ltLenis?.start?.();
      } catch {}
      if (targetId === "__top__") {
        window.scrollTo(0, 0);
        try {
          (window as any).__ltLenis?.scrollTo?.(0, { immediate: true, force: true });
        } catch {}
        return;
      }
      const resolvedId = targetId === "contact" ? "free-audit" : targetId;
      const el = document.getElementById(resolvedId) || document.getElementById(targetId);
      if (el) {
        try {
          const lenis = (window as any).__ltLenis || (window as any).__vcLenis || (window as any).lenis;
          if (lenis && typeof lenis.scrollTo === "function") {
            lenis.scrollTo(el, { offset: -20 });
            return;
          }
        } catch {}
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [currentPath, pendingScrollId]);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.getAttribute("target") === "_blank") return;

      const rawHref = anchor.getAttribute("href") || "";
      if (!rawHref || /^(mailto|tel|sms|javascript):/i.test(rawHref)) return;

      if (rawHref.startsWith("#")) {
        const localId = rawHref.slice(1);
        const localEl = localId ? document.getElementById(localId) : null;
        if (localEl) {
          e.preventDefault();
          try {
            window.history.replaceState(null, "", `${window.location.pathname}#${localId}`);
          } catch {}
          requestAnimationFrame(() => {
            try {
              document.documentElement.style.overflow = "";
              const lenis = (window as any).__ltLenis || (window as any).__vcLenis || (window as any).lenis;
              if (lenis && typeof lenis.scrollTo === "function") {
                lenis.start?.();
                lenis.scrollTo(localEl, { offset: -96 });
                return;
              }
            } catch {}
            localEl.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          return;
        }
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const path = normalizePath(url.pathname);
      const hash = url.hash.replace(/^#/, "");

      if (BLOG_ARTICLE_PATHS.has(path)) {
        e.preventDefault();
        try {
          document.documentElement.style.overflow = "";
          (window as any).__ltLenis?.start?.();
        } catch {}
        window.history.pushState(null, "", path);
        setCurrentPath(path);
        const toTop = () => {
          window.scrollTo(0, 0);
          try {
            (window as any).__ltLenis?.scrollTo?.(0, { immediate: true, force: true });
          } catch {}
        };
        toTop();
        requestAnimationFrame(() => requestAnimationFrame(toTop));
        window.setTimeout(toTop, 150);
        window.setTimeout(toTop, 400);
        return;
      }

      let sectionId = "";
      if (hash) {
        sectionId = hash === "contact" ? "free-audit" : hash;
      } else if (path === "/") {
        e.preventDefault();
        if (normalizePath(window.location.pathname) !== "/") {
          window.history.pushState(null, "", "/");
          window.scrollTo(0, 0);
          try {
            (window as any).__ltLenis?.scrollTo?.(0, { immediate: true, force: true });
          } catch {}
          setPendingScrollId("__top__");
          setCurrentPath("/");
        } else {
          try {
            if (window.location.hash) {
              window.history.replaceState(null, "", "/");
            }
          } catch {}
          try {
            document.documentElement.style.overflow = "";
            const lenis = (window as any).__ltLenis || (window as any).__vcLenis || (window as any).lenis;
            if (lenis && typeof lenis.scrollTo === "function") {
              lenis.start?.();
              lenis.scrollTo(0);
              return;
            }
          } catch {}
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      } else if (path.startsWith("/services")) {
        sectionId = "services";
      } else if (path.startsWith("/work")) {
        sectionId = "work";
      } else if (path.startsWith("/pricing")) {
        sectionId = "pricing";
      } else if (path.startsWith("/about")) {
        sectionId = "about";
      } else if (path.startsWith("/blog")) {
        sectionId = "blog";
      } else if (path.startsWith("/contact") || path.startsWith("/careers") || path.startsWith("/free-audit")) {
        sectionId = "free-audit";
      }

      if (sectionId) {
        e.preventDefault();
        try {
          document.documentElement.style.overflow = "";
          (window as any).__ltLenis?.start?.();
        } catch {}
        if (normalizePath(window.location.pathname) !== "/") {
          window.history.pushState(null, "", `/#${sectionId}`);
          setPendingScrollId(sectionId);
          setCurrentPath("/");
          return;
        }
        try {
          window.history.replaceState(null, "", `/#${sectionId}`);
        } catch {}
        const el = document.getElementById(sectionId);
        if (el) {
          requestAnimationFrame(() => {
            try {
              document.documentElement.style.overflow = "";
              const lenis = (window as any).__ltLenis || (window as any).__vcLenis || (window as any).lenis;
              if (lenis && typeof lenis.scrollTo === "function") {
                lenis.start?.();
                lenis.scrollTo(el, { offset: -20 });
                return;
              }
            } catch {}
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  return (
    <div style={{ width: "100%", minHeight: "100vh", position: "relative" }}>
      {/* Hidden CMS Bridge rows powering all sections */}
      <CmsBridge />

      {/* Initial Brand Loader & Smooth Wheel Controller */}
      <RwLoader
        {...THEME_TOKENS}
        bpHint="auto"
        duration={1.15}
        enabled={true}
        oncePerSession={true}
        respectRm={true}
        tag=""
        word=""
      />
      <RwSmooth enabled={true} strength={1} />

      {/* Floating 3-Zone Top Bar */}
      <RwHeader
        {...THEME_TOKENS}
        bpHint="auto"
        closeLabel="Close"
        contactLabel="Say hello"
        ctaLabel="Get a free audit"
        ctaLink="/#free-audit"
        followLabel="Follow"
        links="Home:/, Services:/#services, Google Profile:/google-business-profile, Work:/#work, Pricing:/#pricing, About:/about, Blog:/blog"
        menuLabel="Menu"
        timeLabel="Perth time"
        style={{ width: "100%" }}
      />

      {/* Main 12-Section Homepage Flow or Subpage */}
      {currentPath === "/google-business-profile" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <GoogleBusinessProfilePage />
        </main>
      ) : currentPath === "/local-seo" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <LocalSeoPage />
        </main>
      ) : currentPath === "/social-media-management" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <SocialMediaManagementPage />
        </main>
      ) : currentPath === "/blog" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <BlogIndexPage />
        </main>
      ) : currentPath === "/blog/local-seo-perth" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <LocalSeoPerthArticle />
        </main>
      ) : currentPath === "/blog/instagram-reels-small-business" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <InstagramReelsArticle />
        </main>
      ) : currentPath === "/blog/facebook-ads-small-business" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <FacebookAdsArticle />
        </main>
      ) : currentPath === "/blog/google-business-profile-suspended" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <GbpSuspendedArticle />
        </main>
      ) : currentPath === "/blog/seo-for-tradies-perth" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <TradiesSeoArticle />
        </main>
      ) : currentPath === "/blog/is-google-business-profile-free" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <GbpFreeArticle />
        </main>
      ) : currentPath === "/case-studies/west-road-farm" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <WestRoadFarmCaseStudy />
        </main>
      ) : currentPath === "/privacy" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <PrivacyPolicyPage />
        </main>
      ) : currentPath === "/terms" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <TermsConditionsPage />
        </main>
      ) : currentPath === "/refunds" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <RefundPolicyPage />
        </main>
      ) : currentPath === "/google-business-profile-reinstatement" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <GbpReinstatementPage />
        </main>
      ) : currentPath === "/about" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <AboutPage />
        </main>
      ) : currentPath === "/contact" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <ContactPage />
        </main>
      ) : currentPath !== "/" ? (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
          <NotFoundPage />
        </main>
      ) : (
        <main style={{ width: "100%", position: "relative", zIndex: 1 }}>
        {/* Hero */}
        <div id="hero">
          <RwHero
            {...THEME_TOKENS}
            bpHint="auto"
            chips="❤|1.2k likes on one reel;+|86 new followers;★|New 5-star review;#1|“dentist near me”;●|12 leads today;↗|CTR up to 4.8%;✓|Call booked · Tue 10:30;◎|+318 profile visits;▶|48k video views;$|ROAS 6.2×"
            counterLabel="VIEWS FOR OUR CLIENTS"
            counterStart={270461}
            eyebrow="Digital marketing agency for Perth & Australia"
            focusX={50}
            focusY={50}
            heading="Get seen by|the *right crowd.*"
            hint="Move to reach · click to launch a campaign"
            navCta="Get a free audit"
            navLinks="Services:/#services, Google Profile:/google-business-profile, Work:/#work, Pricing:/#pricing, About:/about, Blog:/blog"
            primary="Get a free audit"
            primaryLink="/#free-audit"
            secondary="See real results"
            secondaryLink="/#real-results"
            services="SEO, Social media, Paid ads, Content"
            showNav={false}
            subCopy="We get Australian small businesses seen on Google, social media and ads, and report every result in plain numbers."
            style={{ width: "100%" }}
          />
        </div>

        {/* (00) Clients — Radar */}
        <div id="real-results" style={{ scrollMarginTop: "80px" }}>
          <RwClients
            {...THEME_TOKENS}
            bpHint="auto"
            clients="Facebook views, Engagement, New followers, Comments, Messages, Group post reach, Reel views, Shares, Google views (Sept), Instagram reach"
            badges="390k;41k;1,500+;150+;70+;30k+;8k+;18+;1,653;1,500"
            clientsCount=""
            eyebrow="(00) Real results"
            heading="Real numbers from a|*Perth farm stall*."
            line="One local business, 28 days of Google, Facebook and Instagram work. Every number below is real."
            ratingLine="GOOGLE · FACEBOOK · INSTAGRAM"
            readout="Last ping"
            rings="Local;Regional;National;Global"
            style={{ width: "100%" }}
          />
        </div>

        {/* (01) Why Work360 — 1,200 People Crowd */}
        <div id="about">
          <RwIntro
            {...THEME_TOKENS}
            bpHint="auto"
            button="About us"
            buttonLink="/#about"
            buyersShare={12}
            clusters="Search|312|searching “café near me”;Feeds|1,204|following #perthfood;Audiences|88|lookalikes"
            crowdLabel="locals near you"
            eyebrow="(01) Why Work360"
            facts="Founded 2026;Founder-led, remote;Serving Australia"
            heading="Everyone is a|crowd. We find|*your brand*."
            ratioLabel="1 in"
            ratioTail="is your buyer"
            subCopy="Most local businesses aren't invisible. They're just showing up in the wrong places. We find where your customers search, scroll and ask, and put you there. You work directly with founder Sharanpreet Singh. Your accounts stay yours. No lock-in, just 30 days' notice."
            style={{ width: "100%" }}
          />
        </div>

        {/* (02) Services — 6-Channel Horizontal Accordion */}
        <div id="services">
          <RwServices
            {...THEME_TOKENS}
            adsHeadline="Free coffee with your first breakfast"
            articleTitle="How to rank #1 for “near me” searches"
            bpHint="auto"
            brandName="yourcafe"
            button="All services"
            buttonLink="/#pricing"
            exploreLabel="Explore"
            eyebrow="(02) Services"
            fromLabel="From"
            heading="Six channels.|*One* growth plan."
            hint="Scroll to switch channels, or pick one"
            includesLabel="What's included"
            intro="SEO, social, ads, content, web and brand under one retainer, managed directly by the founder, with one monthly report."
            seoQuery="cafe near me"
            socialHandle="@yourcafe"
            webUrl="yoursite.com/offer"
            style={{ width: "100%" }}
          />
        </div>

        <div id="who-we-help">
          <RwWhoWeHelp {...THEME_TOKENS} />
        </div>

        {/* (03) Case Studies — Before / After Slider */}
        <div id="work">
          <RwWork
            {...THEME_TOKENS}
            afterLabel="After"
            autoplay={true}
            beforeLabel="Before"
            bpHint="auto"
            button="All case studies"
            buttonLink="/#reviews"
            dragLabel="Drag"
            eyebrow="(03) Case studies"
            heading="Results you can|*count*."
            intro="One real client, five sample plans. One habit: we report the number that pays the bills."
            readLabel="Read the case"
            sliderLabel="Compare before and after"
            style={{ width: "100%" }}
          />
        </div>

        {/* (04) How We Work — Trapezoid Funnel */}
        <div id="process">
          <RwFunnel
            {...THEME_TOKENS}
            bpHint="auto"
            eyebrow="(04) How we work"
            foot="A real client funnel · Perth farm stall · 28 days"
            heading="From attention|to *clients*."
            intro="Every retainer runs the same four steps. You see the funnel fill in your report every month."
            stages="Reach:390,229;Clicks:17,000;Leads:1,940;Actions:370"
            steps="Audit · Week 1: We study your site, ads and competitors and find the fastest wins.;Launch · Week 2–3: Campaigns, content and fixes go live.;Optimise · Month 2: We test creatives, keywords and pages every week.;Scale · Month 3+: We put more budget and content behind what works."
            style={{ width: "100%" }}
          />
        </div>

        {/* (05) The Numbers — Full-Bleed Lime Dashboard */}
        <div id="numbers">
          <RwNumbers
            {...THEME_TOKENS}
            bpHint="auto"
            deltaLabel="Still growing"
            events="GOOGLE BUSINESS PROFILE;WEBSITES;SOCIAL MEDIA;ADS;BRANDING;PERTH, WA"
            eyebrow="(05) The numbers"
            heading="Real results we *got*."
            intro="Real Google numbers from a Perth client."
            kpis="1,653:people who viewed the profile:up;98:profile interactions:up;267:searches showed the profile:up;83%:views from mobile:up"
            liveLabel="Live"
            months="Start,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Now"
            range="September 2026"
            reportLabel="Client report · 2026"
            tabs="Overview, SEO, Social, Ads"
            style={{ width: "100%" }}
          />
        </div>

        {/* (06) Content — Masonry Social Feed */}
        <div id="content">
          <RwFeed
            {...THEME_TOKENS}
            bpHint="auto"
            button="Social media service"
            buttonLink="/#services"
            eyebrow="(06) Content"
            heading="Content that|*stops the scroll.*"
            posts="https://framerusercontent.com/images/xbfdpTvZzzafiJOwtXCs0luyp2I.webp|@yourcafe|2418|post;https://framerusercontent.com/images/1DPklcMWo4iq1F5uWVjcytvrsc.webp|@yourbeauty|8114|carousel|5;https://framerusercontent.com/images/yOk3vEq9TQ9CWpwuFmZY86mAVY.webp|@yourgym|3912|reel|48k;https://framerusercontent.com/images/s0jwUqVTFxGplLAwU0WLa8rbdw.webp|@yourbeachshop|5630|post;https://framerusercontent.com/images/YpYjh1duUyRdFMaCaQZ6JVDbmko.webp|@yourbakery|1204|post;https://framerusercontent.com/images/HeKFyo7MfYy7GEQSGOPGXvhVHvo.webp|@yourstore|9870|reel|112k;https://framerusercontent.com/images/oSWgZWTjPoakKUa7CvtJ6TXueP0.webp|@yourbeauty|3307|carousel|3;https://framerusercontent.com/images/3nqFQlS1bXsh1PS74cijri0AhSM.webp|@yourflorist|1786|post;https://framerusercontent.com/images/yg9StsTkn2mS5VxfA3YnyrJNM1Q.webp|@yourpetshop|2205|reel|21k;https://framerusercontent.com/images/mnE5eA5CunHm89doTbOt2H7pHdE.webp|@yourflorist|2874|carousel|4;https://framerusercontent.com/images/uYN9bcKFZFsqzLzQWUSswf4QIs.webp|@yourbakery|2951|carousel|6;https://framerusercontent.com/images/eMqxq3byjv5ceZYESvRLuMWVug.webp|@yourbeachshop|3690|post;https://framerusercontent.com/images/xbfdpTvZzzafiJOwtXCs0luyp2I.webp|@yourcafe|1932|post;https://framerusercontent.com/images/yOk3vEq9TQ9CWpwuFmZY86mAVY.webp|@yourgym|4480|reel|64k;https://framerusercontent.com/images/1DPklcMWo4iq1F5uWVjcytvrsc.webp|@yourbeauty|2660|carousel|3;https://framerusercontent.com/images/3nqFQlS1bXsh1PS74cijri0AhSM.webp|@yourflorist|1540|post;https://framerusercontent.com/images/HeKFyo7MfYy7GEQSGOPGXvhVHvo.webp|@yourstore|7120|reel|84k;https://framerusercontent.com/images/uYN9bcKFZFsqzLzQWUSswf4QIs.webp|@yourbakery|2074|carousel|4"
            reelLabel="views"
            stats="Reels;Carousels;Stories"
            subCopy="We plan, edit and post for our clients every week, using photos and clips you send us. Reels, carousels and stories made for how each platform actually works."
            style={{ width: "100%" }}
          />
        </div>

        {/* Client Reviews — iPhone Lockscreen Notifications */}
        <div id="reviews">
          <RwReviews
            {...THEME_TOKENS}
            appName="Work360"
            badges="Facebook;34 in 1 hour;Perth, WA"
            bpHint="auto"
            button="Read case studies"
            buttonLink="/#work"
            clock="09:41"
            date="Tuesday, 29 September"
            eyebrow="Client messages"
            heading="Real messages.|Real *growth*."
            rating="1,499"
            reviewsLabel="Followers for one client"
            subCopy="These are real messages from our client when the numbers moved."
            times="now;2m ago;9m ago;26m ago;1h ago;3h ago"
            style={{ width: "100%" }}
          />
        </div>

        {/* (07) Pricing — Monthly / Quarterly Retainers */}
        <div id="pricing">
          <RwPricing
            {...THEME_TOKENS}
            billedM="Billed monthly · cancel anytime"
            billedQ="Billed every 3 months"
            bpHint="auto"
            buttonLink="/#free-audit"
            compare="Compare plans"
            compareLink="/#faq"
            currency="$"
            eyebrow="(07) Pricing"
            featuredChip="Most picked"
            heading="Simple monthly|*retainers*."
            monthly="Monthly"
            note="Prices in AUD, no GST added · No long contracts · 30 days notice · ad spend paid to the platforms directly · Google profile only: A$299 setup, then A$199/month"
            perMonth="/mo"
            quarterly="Quarterly"
            saveTag="−10%"
            sub="Pick the channels you need. Every plan is done by the founder, with a plain-number monthly report."
            style={{ width: "100%" }}
          />
        </div>

        {/* (08) FAQ — Accordion with Vertical Progress Track */}
        <div id="faq">
          <RwFaq
            {...THEME_TOKENS}
            bpHint="auto"
            button="Get a free audit"
            buttonLink="/#free-audit"
            cardBody="We check your site, socials and ads, and send you a written plan. You keep it either way."
            cardLabel="Still unsure?"
            cardTitle="Get a free audit."
            emailLabel="Or write to"
            eyebrow="(08) FAQ"
            firstOpen={true}
            heading="Questions,|*answered*."
            replyNote="We reply within 24 hours"
            style={{ width: "100%" }}
          />
        </div>

        {/* (09) Insights — Featured + 2 Editorial Rows */}
        <div id="blog">
          <RwJournal
            {...THEME_TOKENS}
            bpHint="auto"
            button="All articles"
            buttonLink="/blog"
            chip="▲|PERTH TIPS"
            count={3}
            eyebrow="(09) Insights"
            heading="Ideas we|*test* first."
            readSuffix="read"
            sub="What we learn running campaigns every week, written up so you can use it too."
            style={{ width: "100%" }}
          />
        </div>

        {/* (10) Free Audit — Ready to be seen? */}
        <div id="free-audit" style={{ scrollMarginTop: "80px" }}>
          <RwCta
            {...THEME_TOKENS}
            bpHint="auto"
            budgetLabel="Monthly budget"
            budgets="Under $1,000/mo, $1,000–$2,000/mo, $2,000–$3,000/mo, $3,000+/mo"
            button="Get my free audit"
            cardLabel="Availability"
            clockLabel="Perth time"
            emailPlaceholder="Work email"
            eyebrow="(10) Free audit"
            heading="Ready to be|*seen?*"
            privacy="No spam. We reply within 24 hours."
            spotsLeft={3}
            spotsNote="Start any time"
            spotsTitle="Taking new clients now"
            spotsTotal={8}
            sub="Get a free audit of your Google profile, website, socials and ads. You get a written report showing what to fix first, and you keep it whether we work together or not."
            teamNote="Founder-led, remote"
            style={{ width: "100%" }}
          />
        </div>
      </main>
      )}

      {/* Footer — Giant Interactive Work360 Wordmark */}
      <div id="footer">
        <RwFooter
          {...THEME_TOKENS}
          blurb=""
          bpHint="auto"
          button="Get a free audit"
          buttonLink="/#free-audit"
          clockLabel="Perth time"
          company="About:/about, Work:/#work, Contact:/contact"
          companyTitle="Company"
          contactTitle="Contact"
          hint="Move over the name"
          layer={9}
          legal="Privacy:/privacy, Terms:/terms, Refunds:/refunds"
          madeWith="Built by Work360Agency"
          madeWithLink=""
          resources="Blog:/blog, Pricing:/#pricing, FAQ:/#faq"
          resourcesTitle="Resources"
          reveal={false}
          servicesTitle="Services"
          wordmark=""
          style={{ width: "100%" }}
        />
      </div>

      {/* Floating Message us button: Messenger + WhatsApp */}
      <RwContactFab />
    </div>
  );
}
