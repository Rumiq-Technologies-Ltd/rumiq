/**
 * ARCHIVE — closed job postings, kept for reference. Nothing imports this file,
 * so none of it appears on the site, in the sitemap or in the structured data.
 *
 * To bring a role back:
 *   0. If the Careers section is gone from the landing page, restore it first: copy
 *      `archivedCareersSection` back into `landing.careers` and re-add the Careers block
 *      to app/(landing)/page.tsx (components/landing/careers-roles.tsx is kept).
 *   1. Move its entry from `archivedRoles` into `landing.careers.roles`
 *      in content/landing/index.ts.
 *   2. Move its entry from `archivedRoleDetails` into `roleDetails`
 *      in content/landing/careers.ts (the keys are the role ids).
 *   3. Check the closing date and start; the landing facts strip is shared.
 * The role page itself (components/landing/role-page.tsx) is generic and needs no change.
 */

import type { RoleDetail } from './careers';

/** The landing page's Careers section copy and shared facts, as they were when roles were open. */
export const archivedCareersSection = {
  eyebrow: "Careers",
  headline: "Join us early. We're hiring.",
  intro:
    "Rumiq is a new company with real clients and real work from day one. We’re building a small, sharp team in Islamabad, and the people who join now will shape how we grow.",
    facts: [
      { label: "Type", value: "Full-time, in person" },
      {
        label: "Location",
        value: "Shared living and working space, Islamabad",
      },
      {
        label: "Contract",
        value: "1 year, with regular performance reviews",
      },
      {
        label: "Hours",
        value: "Pakistan business hours, with US hours when needed",
      },
      {
        label: "Accommodation",
        value:
          "Free, in the shared living and working space, for the full contract",
      },
    ],
};

export const archivedRoles = [
      {
        id: "digital-marketing-specialist",
        tabLabel: "Digital Marketing Specialist",
        title: "Digital Marketing Specialist",
        summary:
          "Own paid ads, organic social growth, SEO, AEO and local search for our clients during an intensive period of growth.",
        youllWorkOn: [
          "Plan, launch and optimize Google Ads campaigns",
          "Run Meta Ads for local lead generation, and TikTok Ads for national clients",
          "Grow client Facebook and Instagram accounts, plus TikTok for national clients",
          "Run SEO, local SEO and Google Business Profiles",
          "Lead AEO so clients are recommended by AI search and assistants",
          "Build an AI-assisted performance dashboard",
        ],
        youllBring: [
          "3–5 years in digital marketing, ideally including time at an agency",
          "Proven, hands-on results with Google Ads and Meta Ads, backed by numbers",
          "Hands-on SEO experience, plus a working understanding of AEO",
          "A track record of growing Instagram and Facebook accounts organically",
          "Fluent US English, written and spoken",
          "A fast, skilled AI user, able to show how AI has made their workflow more efficient",
          "Committed to patient privacy, and willing to learn HIPAA & other healthcare rules and build them into how you work",
        ],
        applySubject: "Digital Marketing Specialist – Islamabad",
        start: "Mid-November 2026",
        applicationsClose: "2026-11-12",
        applicationsNote:
          "Applications close 12 November 2026, close of business (Pakistan time). Only shortlisted candidates will be contacted.",
      },
      {
        id: "ai-video-producer",
        tabLabel: "AI Video Producer & Motion Designer",
        title: "AI Video Producer & Motion Designer",
        summary:
          "Take ideas from concept to finished cut with AI video tools and traditional craft, for social media, ads, LinkedIn, YouTube and presentations.",
        youllWorkOn: [
          "Produce reels, ads and videos for Instagram, Facebook, TikTok, LinkedIn and YouTube, plus longer videos for YouTube and presentations",
          "Create AI avatar and presenter videos in HeyGen, from script to finished edit",
          "Edit live-action footage of real people, such as interviews, testimonials and talking-head videos, using AI tools to clean up, enhance and speed up the edit",
          "Record, edit and mix human voiceovers, or produce AI voiceovers when they suit the piece better",
          "Create motion graphics, kinetic typography, logo animations and explainer videos",
          "Run our full AI video pipeline, and keep improving it as new tools appear",
          "Add music and sound design, and color-grade every video for a consistent brand look",
          "Create supporting graphics with AI tools when a campaign needs them",
          "Keep an organized library of reference images, prompts, templates and brand assets",
          "Manage several projects at once and deliver on time",
        ],
        youllBring: [
          "2–3 years in video editing and motion graphics, with a showreel that proves it",
          "Strong skills in Adobe Premiere Pro (or DaVinci Resolve) and After Effects",
          "Hands-on experience with at least one AI image tool and one AI video tool, such as Nano Banana, ChatGPT images, Midjourney, Kling, Runway, Veo or Higgsfield",
          "Experience with AI avatar tools such as HeyGen, or the ability to learn them quickly",
          "Experience editing live-action footage and working with human voiceovers",
          "A good grasp of Photoshop for preparing reference images and fixing details",
          "Storytelling ability: you know how to structure a 15–60 second video that holds attention",
          "Good written and spoken English",
        ],
        applySubject: "AI Video Producer – [Your Name]",
        start: "As soon as possible",
        applicationsClose: "2026-11-20",
        applicationsNote:
          "Applications close 20 November 2026, close of business (Pakistan time). We review applications as they arrive, so apply early.",
      },
] as const;

export const archivedRoleDetails: Record<string, RoleDetail> = {
  'digital-marketing-specialist': {
    apply: {
      headline: 'Send us your CV and portfolio.',
      steps: [
        { title: 'Email us.', body: 'Send your CV and portfolio, with the role in the subject line.' },
        { title: 'We review.', body: 'Only shortlisted candidates will be contacted.' },
        { title: 'You start.', body: 'The contract begins in mid-November 2026.' },
      ],
    },
    pitch:
      'You will run paid ads, organic social, SEO, AEO and local search for our healthcare clients, and see the results of your work quickly.',
    opportunity: {
      eyebrow: 'The opportunity',
      headline: 'Own the result, not one channel.',
      intro:
        'At many agencies, one person runs one channel. Here you run all of them for each client, and you see what each one brings in.',
      points: [
        {
          icon: 'layers',
          title: 'Every channel, one owner.',
          body: 'Google Ads, Meta Ads, TikTok Ads, SEO, local search and AEO, all planned together.',
        },
        {
          icon: 'chart',
          title: 'Results you can show.',
          body: 'You build a performance dashboard for each client, so the numbers are clear to them and to you.',
        },
        {
          icon: 'zap',
          title: 'Early on AEO.',
          body: 'Helping clients get recommended by AI search and assistants is a new and evolving field, and you will lead it.',
        },
        {
          icon: 'trending-up',
          title: 'Systems building.',
          body: 'Early marketers set the marketing approach of Rumiq and our clients. What you build now may become how future clients’ campaigns are run.',
        },
      ],
    },
    work: {
      headline: 'What you’ll work on, for each client.',
      intro: 'From the first campaign to the client dashboard.',
    },
    people: {
      eyebrow: 'Who we want',
      headline: 'The kind of person who fits.',
      intro: 'Skills get you shortlisted. These qualities decide whether you enjoy working with us.',
      qualities: [
        {
          icon: 'target',
          title: 'Numbers-minded.',
          body: 'You can say what you spent, what it brought back and what you changed because of it.',
        },
        {
          icon: 'wand',
          title: 'Quick with AI.',
          body: 'You use AI in your daily work and can show how it made you more efficient.',
        },
        {
          icon: 'shield-check',
          title: 'Careful with patient data.',
          body: 'Healthcare is different, and you are willing to learn HIPAA and other healthcare standards properly.',
        },
        {
          icon: 'handshake',
          title: 'Takes ownership.',
          body: 'You do not wait to be told. You find the next useful thing and do it.',
        },
      ],
    },
  },
  'ai-video-producer': {
    pitch:
      'You will take ideas from concept to finished cut, with traditional production craft and AI video tools, and own our video and motion content for social media, ads, LinkedIn, YouTube and presentations.',
    opportunity: {
      eyebrow: 'The opportunity',
      headline: 'Own video from idea to final cut.',
      intro:
        'You will not just edit someone else’s footage. You take the idea all the way to the finished cut, and you choose the right tool for each story.',
      points: [
        {
          icon: 'layers',
          title: 'Idea to final cut.',
          body: 'Concept, storyboard, AI generation, finishing and edit, all in your hands.',
        },
        {
          icon: 'wand',
          title: 'The latest AI tools.',
          body: 'Work hands-on every day with the newest AI image, video and avatar tools.',
        },
        {
          icon: 'handshake',
          title: 'Direct access.',
          body: 'You work directly with our CEO and a small team, with real ownership of everything you make.',
        },
        {
          icon: 'trending-up',
          title: 'Systems building.',
          body: 'Early video producers set the production standard of Rumiq and our clients. What you build now may become how future clients’ videos are made.',
        },
      ],
    },
    work: {
      headline: 'What you’ll work on, for each client.',
      intro: 'Video and motion. Our developers handle UI and web design.',
    },
    pipeline: {
      eyebrow: 'How we make videos',
      headline: 'The pipeline you will run.',
      intro: 'A hybrid of production craft and AI tools, from first idea to final delivery.',
      steps: [
        {
          title: 'Concept and storyboard.',
          body: 'Develop the idea with the team, draft the script (AI tools help), and storyboard each shot, including which aspect ratios you need.',
        },
        {
          title: 'Product reference images.',
          body: 'Build clean, accurate reference images of the product or location in Photoshop, and basic 3D such as Cinema 4D or Blender where useful. These keep the product consistent when AI generates around it.',
        },
        {
          title: 'AI still images.',
          body: 'Generate on-brand stills with AI image tools such as Nano Banana (Google Gemini) or ChatGPT image generation, using the reference images as input.',
        },
        {
          title: 'Image-to-video.',
          body: 'Animate the stills in AI video tools such as Kling, Runway, Veo or Higgsfield.',
        },
        {
          title: 'Repair and finishing.',
          body: 'In After Effects, fix AI artifacts and add text, titles, logos and motion graphics.',
        },
        {
          title: 'Edit and assemble.',
          body: 'In Premiere Pro (or DaVinci Resolve), combine AI shots with live and stock footage, add voiceover (human or AI), music and sound design, then cut versions for each platform and for presentations.',
        },
        {
          title: 'Quality control.',
          body: 'Check every piece for accuracy and brand consistency before it goes out, while juggling several projects against deadlines.',
        },
      ],
      note: 'Not everything we make is fully AI-generated. Many videos feature real people, filmed footage and human voiceovers, which you edit and enhance with AI tools. We also make presenter-style videos with AI avatars in HeyGen. The right tool depends on the story, and part of your job is choosing it.',
      standardsTitle: 'Our production standards',
      standards: [
        {
          title: 'Product bible first.',
          body: 'Create 5–10 clean, consistently lit reference images of each product or location. Every AI generation starts from these.',
        },
        {
          title: 'Stills first, then animate.',
          body: 'Image-to-video gives far more control than text-to-video and wastes fewer credits.',
        },
        {
          title: 'Short shots.',
          body: 'AI quality drops in long clips, so keep shots to 5–10 seconds and stitch them together in the edit.',
        },
        {
          title: 'Prompts in a fixed order.',
          body: 'Subject, action, camera move, lighting, style, mood. Generate 3–4 variants of each shot and keep the best.',
        },
        {
          title: 'No AI-rendered logos or on-screen text.',
          body: 'AI garbles them. All text and logos are added in After Effects.',
        },
        {
          title: 'Plan for every format.',
          body: 'Deliver 9:16, 1:1 and 16:9 versions, and burn in captions, since most social video is watched on mute.',
        },
        {
          title: 'One look, one voice.',
          body: 'Use one color grade (LUT) and one voice across a series, so it feels like a single brand.',
        },
      ],
    },
    people: {
      eyebrow: 'Who we want',
      headline: 'The kind of person who fits.',
      intro: 'A strong showreel gets you shortlisted. These qualities decide whether you enjoy working with us.',
      qualities: [
        {
          icon: 'eye',
          title: 'Detail-obsessed.',
          body: 'You notice when a product looks slightly different from one shot to the next.',
        },
        {
          icon: 'sparkles',
          title: 'A sharp creative eye.',
          body: 'You have a strong sense of visual aesthetics, composition and pacing.',
        },
        {
          icon: 'wand',
          title: 'Curious about AI.',
          body: 'You enjoy trying new AI tools, and you learn them quickly.',
        },
        {
          icon: 'target',
          title: 'Takes ownership.',
          body: 'You are hard-working and reliable, and you see every piece through to delivery.',
        },
      ],
    },
    niceToHave: [
      'Basic 3D (Cinema 4D or Blender) for product references',
      'Product photography and lighting, or camera, gimbal and green-screen experience',
      'Motion tracking and rotoscoping, for example in Mocha',
      'Sound design and AI voiceover tools, for example ElevenLabs',
      'Experience creating content for healthcare, wellness or other regulated industries, and an understanding of patient privacy',
    ],
    apply: {
      headline: 'Send us your CV and showreel.',
      include: [
        'Your CV',
        'A link to your showreel or video portfolio (YouTube, Vimeo, Behance, Google Drive or Instagram)',
        'For one video you made with AI tools: a short note on the steps and tools you used',
        'Your earliest start date',
      ],
      steps: [
        { title: 'Email us.', body: 'Send everything listed, with the role in the subject line.' },
        {
          title: 'We review.',
          body: 'We read applications as they arrive. Applications without video work will not be considered.',
        },
        { title: 'Practical task.', body: 'Shortlisted candidates will be asked to complete a short practical task.' },
      ],
    },
  },
};
