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
    "I build subscription and payment experiences end to end, and I work comfortably with the non-dev teams who rely on them.",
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
    // TODO: optionally add 1-2 sentences about what you are looking for in Vancouver (role type, team size, work authorization).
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
      "A consumer web app for the Welaaa audiobook and e-book platform, built from scratch, with one-time payments integrated end to end.",
    stack: ["React", "TypeScript", "Next.js"], // TODO: confirm the actual stack
    details: [
      "Built from scratch.",
      "Integrated one-time payments end to end.",
      "TODO: add result metric (e.g. conversion, load time, users).",
      "TODO: team size and your exact responsibilities.",
      "TODO: payment provider(s) and key technical challenges.",
    ],
    links: [], // TODO: add live link if public
  },
  {
    title: "Electron E-book Viewer",
    summary: "A desktop e-book viewer built with Electron.",
    stack: ["Electron", "TypeScript"], // TODO: confirm the actual stack
    status: "Planning to release",
    details: [
      "TODO: what problem it solves and who it is for.",
      "TODO: key features (e.g. rendering approach, offline reading, DRM).",
      "TODO: release timeline or platforms.",
    ],
    links: [], // TODO: add repo or demo link
  },
  {
    title: "Event Builder & Event Dashboard",
    summary:
      "Event builder and event dashboard features inside the company's internal dashboard tool.",
    stack: ["React", "TypeScript"], // TODO: confirm the actual stack
    details: [
      "TODO: who uses it (internal teams) and what it replaced.",
      "TODO: what the builder lets non-dev teams do without engineers.",
      "TODO: impact metric (e.g. time saved, events launched).",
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
      "TODO: 2-3 achievements with numbers (e.g. Welaaa Story web, payments, event dashboard).",
    ],
  },
  {
    company: "VGEN",
    note: "VGen Co., Ltd.",
    role: "Frontend Developer",
    period: "Oct 2021 – Jul 2023",
    highlights: ["TODO: 2-3 achievements with numbers."],
  },
];

export const education = [
  {
    school: "Sookmyung Women's University",
    detail: "B.A., LCB Hospitality Management",
  },
  {
    school: "Frontend Bootcamp",
    detail: "2021", // TODO: add bootcamp name
  },
];
