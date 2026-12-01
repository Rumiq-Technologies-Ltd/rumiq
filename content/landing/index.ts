/**
 * TEMPORARY LANDING PAGE — copy for rumiq.ai's one-page site.
 *
 * Source: the copy supplied by the owner, converted to US English. Every
 * string on the landing page lives here. Components only compose.
 *
 * Wording to keep exactly as supplied: "HIPAA-conscious" (not "HIPAA compliant"),
 * and no client names and no salary anywhere on the page.
 */

import type { CareerFact, CareerRole } from "./careers";

export const landing = {
  /** Page-level metadata. The title is also the OG and JSON-LD headline. */
  meta: {
    title: "Digital marketing & tech for US healthcare",
    description:
      "Rumiq helps US healthcare businesses reach more patients and families, with digital marketing and tech solutions that respect patient privacy.",
  },

  nav: [
    { label: "What we do", href: "/#what-we-do" },
    { label: "Who we work with", href: "/#who-we-work-with" },
    { label: "How we work", href: "/#how-we-work" },
    { label: "Careers", href: "/#careers" },
    { label: "Contact", href: "/#contact" },
  ],

  hero: {
    headline:
      "Helping American healthcare providers get found, chosen & trusted.",
    /** The trailing phrase of `headline`, set in Rumiq Teal. */
    headlineHighlight: "found, chosen & trusted.",
    subheadline:
      "Rumiq helps US healthcare businesses reach more patients and families, with digital marketing and tech solutions that respect patient privacy.",
    primaryCta: { label: "Get in touch", href: "#contact" },
  },

  whatWeDo: {
    eyebrow: "What we do",
    headline: "Everything a healthcare business needs to be found online.",
    intro:
      "We run the full digital presence for our clients, from the first search to the booked appointment.",
    groups: [
      {
        title: "Search & discovery",
        services: [
          {
            label: "Local Search & Google Business Profiles",
            body: "Accurate listings, fresh posts and steady reviews, so nearby patients find our clients first.",
          },
          {
            label: "SEO & AI Search",
            body: "Websites and content structured to rank on Google and to be cited by AI assistants like ChatGPT and Gemini.",
          },
          {
            label: "Paid Media",
            body: "Google Ads and Meta Ads campaigns built around real inquiries, not vanity clicks.",
          },
        ],
      },
      {
        title: "Brand & Content",
        services: [
          {
            label: "Brand Guidelines",
            body: "A clear, consistent look and voice, so every website, app, ad, post or video feels unmistakably like our client.",
          },
          {
            label: "LinkedIn",
            body: "Regular, thoughtful content that helps healthcare professionals become trusted, recognized voices in their field.",
          },
          {
            label: "Email Marketing & Newsletters",
            body: "Useful, well-timed emails and newsletters that keep patients informed and bring them back.",
          },
        ],
      },
      {
        title: "Web & App build",
        services: [
          {
            label: "Copywriting",
            body: "Clear, human writing for websites, apps, ads and emails that explains your products and services in plain language and sounds like you.",
          },
          {
            label: "Website Development",
            body: "Fast, accessible, mobile-first websites that make it easy for patients to find a practice, trust it and book.",
          },
          {
            label: "Mobile Apps",
            body: "User-friendly apps for iPhone and Android, from booking and portals to internal tools, built with privacy in mind.",
          },
        ],
      },
      {
        title: "Social & video",
        services: [
          {
            label: "Image & Video",
            body: "Image and video generation and editing, motion graphics and 3D, for clients’ ads, posts, websites and apps.",
          },
          {
            label: "Social Media",
            body: "Instagram, Facebook and TikTok content that builds trust in local communities and beyond.",
          },
          {
            label: "YouTube",
            body: "Short and long-form video that explains healthcare products and services, answers common questions and puts a friendly face to your business.",
          },
        ],
      },
      {
        title: "Access & growth",
        services: [
          {
            label: "AI Tools",
            body: "Practical AI that saves our clients time and resources, from workflows to smarter reporting.",
          },
          {
            label: "Patient Access & Messaging",
            body: "Making it easy for patients to call, message or book, and making sure every inquiry gets a fast, helpful reply.",
          },
          {
            label: "Analytics & Growth Intelligence",
            body: "Clear tracking and reporting that shows where new patients come from and where to invest next.",
          },
        ],
      },
    ],
  },

  whoWeWorkWith: {
    eyebrow: "Who we work with",
    headline: "Built for American healthcare.",
    paragraphs: [
      "Our clients range from local practices to nationwide services, including physicians, specialists, dental care, pharmacies, laboratories, health spas, home and community care, and medical transport.",
      "What they share is simple: people rely on them, and those people need to find them, understand them and trust them. That is the job we do.",
    ],
  },

  howWeWork: {
    eyebrow: "How we work",
    headline: "What every client can count on.",
    principles: [
      {
        label: "Privacy First. Results Always.",
        body: "Three commitments guide every client we take on. We check compliance first, keep patient information protected, and report every result honestly.",
      },
      {
        label: "Compliance check before we start.",
        body: "Every new client starts with a compliance review of their website, social media and patient access tools. We flag privacy, accessibility and professional-guidance issues, and we fix them before we grow anything.",
      },
      {
        label: "HIPAA-conscious by default.",
        body: "We never pass patient data to ad platforms like Google or Meta. Every campaign is designed around that rule.",
      },
      {
        label: "Measured honestly.",
        body: "We report on inquiries, calls and bookings, and we tell clients plainly what is and isn’t working.",
      },
    ],
  },

  /* No role is open. While `roles` is empty the section shows `closed`; when a
     role is added the page switches to the role list. Closed roles, and the
     copy used when roles were open, live in content/landing/careers-archive.ts. */
  careers: {
    eyebrow: "Careers",
    headline: "No open positions right now.",
    intro:
      "Our team is in place for now, so we’re not hiring at the moment. Rumiq is a small company that’s growing, and when we open a role it will be posted here.",
    closed: {
      body: "If you’d like us to know about you in the meantime, you’re welcome to introduce yourself. We’ll keep it on file and be in touch if a suitable role opens.",
      cta: { label: "Introduce yourself" },
    },
    facts: [] as readonly CareerFact[],
    roles: [] as readonly CareerRole[],
  },

  contact: {
    eyebrow: "Contact",
    headline: "Run a healthcare business in the US?",
    body: "We’re taking on a small number of new clients. Tell us about your business and we’ll get back to you within two working days.",
    cta: { label: "Get in touch" },
  },

  footer: {
    entity: "Rumiq Technologies (SMC-Private) Limited",
    copyright: "Rumiq Technologies © 2026",
    links: [
      { label: "Privacy Notice", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },

  /** General contact address: the Contact section and the legal pages. */
  email: "info@rumiq.ai",
  /** Applications for open roles. Both addresses are aliases that reach the same inbox. */
  careersEmail: "careers@rumiq.ai",
} as const;
