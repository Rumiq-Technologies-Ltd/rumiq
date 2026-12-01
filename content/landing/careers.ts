/**
 * TEMPORARY LANDING PAGE — copy for the role pages (/careers/[slug]).
 *
 * The basics of every role (title, summary, the two lists, the subject line)
 * stay in content/landing/index.ts. This file holds what only the role page
 * says: why join early, the opportunity, the people we want, the package and
 * how to apply. Written in the landing page's voice: plain, warm, concrete,
 * short sentences, no hype. Nothing here states a salary, a client name or a
 * benefit the job postings do not support.
 */

export type IconName =
  | 'rocket'
  | 'users'
  | 'trending-up'
  | 'sparkles'
  | 'shield-check'
  | 'house'
  | 'calendar-check'
  | 'globe'
  | 'target'
  | 'zap'
  | 'handshake'
  | 'eye'
  | 'chart'
  | 'wand'
  | 'layers';

export type Point = { title: string; body: string; icon: IconName };

/** Said on every role page, in this order. */
export const careerShared = {
  labels: {
    back: 'All roles',
    heroEyebrow: 'Careers · Islamabad',
    workEyebrow: 'The job',
    bring: 'You’ll bring:',
    niceToHave: 'Nice to have:',
    alsoHiring: 'Also hiring',
    apply: 'Apply by email',
  },

  startup: {
    eyebrow: 'Where we are',
    headline: 'Early enough to shape it.',
    intro:
      'Rumiq is new, and so is every process we have. Our clients are real, the work starts on day one, and the team is small enough that everyone’s work is seen.',
    points: [
      {
        icon: 'rocket',
        title: 'Real clients from day one.',
        body: 'You work on live campaigns for real healthcare businesses from your first week.',
      },
      {
        icon: 'users',
        title: 'A small, sharp team.',
        body: 'Everyone is close to the work, so good ideas get used quickly.',
      },
      {
        icon: 'trending-up',
        title: 'Build together.',
        body: 'The people who join now will shape how we work and how we grow.',
      },
    ] satisfies Point[],
    honesty:
      'We are still setting up how we work, so not everything has a fixed process yet. If you like helping build things from the start, you will enjoy it here.',
  },

  perks: {
    eyebrow: 'What you get',
    headline: 'What comes with the role.',
    intro: 'No surprises. This is the package as it appears in the job posting.',
    items: [
      {
        icon: 'house',
        title: 'Free accommodation.',
        body: 'You live in our shared living and working space in Islamabad, at no cost, for the full contract.',
      },
      {
        icon: 'calendar-check',
        title: 'A one-year contract.',
        body: 'It comes with regular performance reviews along the way.',
      },
      {
        icon: 'users',
        title: 'Work in person.',
        body: 'You work next to the team, so questions get answered and feedback is quick.',
      },
      {
        icon: 'globe',
        title: 'US healthcare clients.',
        body: 'Pakistan business hours, with US hours when needed.',
      },
      {
        icon: 'sparkles',
        title: 'AI in your workflow.',
        body: 'We expect you to use AI to work faster and better, and we want to see how you do it.',
      },
      {
        icon: 'shield-check',
        title: 'Privacy skills that last.',
        body: 'You learn HIPAA and other healthcare standards, and build them into how you work.',
      },
    ] satisfies Point[],
  },

  apply: {
    eyebrow: 'How to apply',
  },
} as const;

export type RoleDetail = {
  /** One-line pitch under the title. */
  pitch: string;
  opportunity: { eyebrow: string; headline: string; intro: string; points: Point[] };
  work: { headline: string; intro: string };
  people: { eyebrow: string; headline: string; intro: string; qualities: Point[] };
  /** Roles with a longer wish list show it under "You'll bring:". */
  niceToHave?: string[];
  /** How the role's work is made, step by step, then the standards it is held to. */
  pipeline?: {
    eyebrow: string;
    headline: string;
    intro: string;
    steps: { title: string; body: string }[];
    note: string;
    standardsTitle: string;
    standards: { title: string; body: string }[];
  };
  apply: {
    headline: string;
    /** What the email should contain. */
    include?: string[];
    steps: { title: string; body: string }[];
  };
};

/** No role is open. Closed roles live in content/landing/careers-archive.ts. */
export const roleDetails: Record<string, RoleDetail> = {};

/** A role as listed in `landing.careers.roles` (content/landing/index.ts). */
export type CareerRole = {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  youllWorkOn: readonly string[];
  youllBring: readonly string[];
  applySubject: string;
  start: string;
  /** ISO date (YYYY-MM-DD), close of business Pakistan time. */
  applicationsClose: string;
  applicationsNote: string;
};

/** A fact every role shares, shown in the strip on the landing page. */
export type CareerFact = { label: string; value: string };
