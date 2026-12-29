/**
 * All portfolio content lives here. Edit this file only to update the site.
 * Anything marked "TODO:" is a placeholder to replace with real details.
 */

export const site = {
  // TODO: replace with the real production URL once the Vercel domain is set.
  url: "https://yeonkyung-portfolio.vercel.app",
  title: "Yeonkyung Nae | Frontend Developer",
  description:
    "Yeonkyung Nae is a Frontend Developer (React, TypeScript, Next.js) with 5 years of experience building subscription and payment flows, based on a career switch from retail F&B merchandising.",
};

export const hero = {
  name: "Yeonkyung Nae",
  role: "Frontend Developer",
  stack: "React, TypeScript, Next.js",
  pitch:
    "I take products from first commit to launch, with a focus on payments, subscription billing, internal tools and analytics.",
};

export const contact = {
  email: "yeunk0206@gmail.com",
  github: { label: "github.com/jasmine-my", href: "https://github.com/jasmine-my" },
  linkedin: {
    label: "linkedin.com/in/yeonkyungnae",
    href: "https://www.linkedin.com/in/yeonkyungnae",
  },
};

export const about = {
  paragraphs: [
    "I have been working in frontend since 2021, after switching careers from merchandising (MD) in retail food and beverage.",
    "I have 5 years of experience taking products from zero to launch, including payments, subscription billing, internal tools and analytics.",
    "I will be available in Vancouver from May 2027 on an IEC open work permit, with no visa sponsorship needed.",
  ],
  strengths: [
    {
      title: "Communication with non-dev teams",
      body: "Coming from a business background, I translate between product, operations and engineering.",
    },
    {
      title: "Subscription and payment frontend",
      body: "Experience building checkout, one-time payment and subscription flows for a consumer platform.",
    },
    {
      title: "End-to-end ownership",
      body: "I take projects from scratch through release, not only the UI layer.",
    },
  ],
};

export type Project = {
  title: string;
  summary: string;
  stack: string[];
  /** Short bullet points. Entries starting with "TODO:" render as highlighted placeholders. */
  details: string[];
  status?: string;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Welaaa Story Web",
    summary:
      "A consumer web app for the Welaaa audiobook and e-book platform. I led the frontend from the first commit to launch in 5 months.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Docker", "GitHub Actions", "AWS", "Sentry"],
    details: [
      "Team of 3 frontend developers (including me) and 3 backend developers.",
      "Authored 79% of commits and owned payments, authentication, error monitoring (Sentry) and CI/CD (Docker, GitHub Actions, AWS).",
      "Built one-time payments through a payment gateway end to end: order, payment widget, approval and refunds.",
      "Paying users grew 6.4x, and conversion improved by about 5% (relative).",
      "Added payment logging that cut support investigation effort by about 90%.",
    ],
    links: [], // TODO: add live link if public
  },
  {
    title: "Electron E-book Reader",
    summary:
      "A desktop e-book reader that I carried from design document to release.",
    stack: ["Electron", "React", "TypeScript"],
    details: [
      "The share of books opened within 7 days improved by about 32% (relative).",
    ],
    links: [], // TODO: add repo or demo link
  },
  {
    title: "Event Builder & Event Dashboard",
    summary:
      "An event dashboard and canvas-based page builder that let teams publish event pages without developers.",
    stack: ["React", "Ant Design", "Amazon S3"],
    details: [
      "Supports about 30 pages a month with no developer involvement.",
      "Cut the time per page from 2 hours to 5 minutes, roughly 690 hours a year.",
      "A Google Chat bot cut request intake from 5 minutes to 30 seconds.",
    ],
    links: [], // internal tool, likely no public link
  },
];

export type Job = {
  company: string;
  note?: string;
  role: string;
  period: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "Influential Inc.",
    note: "Welaaa audiobook / e-book platform",
    role: "Frontend Developer",
    period: "Aug 2023 – Present",
    highlights: [
      "Worked on subscription billing for over 3 years: unified 5 billing states and added easy-pay methods, a second payment gateway, vouchers and Google multi-billing.",
      "Shipped an under-14 consent flow and a duplicate-account notice that helps returning users.",
      "Introduced Playwright end-to-end tests and raised the TypeScript share of the codebase from 52.9% to 59.7%.",
      "Improved SEO with server-side rendering, significantly increasing search impressions.",
    ],
  },
  {
    company: "VGEN",
    note: "VGen Co., Ltd.",
    role: "Frontend Developer",
    period: "Oct 2021 – Jul 2023",
    highlights: [
      "Built the frontend of OPEN, a power trading platform, with React, TypeScript, React Query and Redux Toolkit.",
      "Developed data grids, charts and role-based views, and documented components in Storybook.",
      "Authored about 29% of the frontend commits.",
    ],
  },
];

export const education = [
  {
    school: "Sookmyung Women's University",
    detail: "B.A., LCB Hospitality Management, 2019",
  },
  {
    school: "Hi Media Academy",
    detail: "Web Publisher & Frontend Program, 2021",
  },
];
