// Edit this file to change your name, headline and links across the whole site.
export const site = {
  name: 'Anita Leung',
  // Short line shown above your name.
  eyebrow: 'AI adoption · Change management · Training · Communications',
  // Line under your name in the hero.
  headline: 'I help people learn new AI tools and make them part of their work.',
  intro:
    'I started in UX/UI design, following the steps customers took and looking for places where I could make things easier. Learning to ask questions and listen closely helped me in hiring, too. When I worked in HR, I used those skills to understand what candidates did well and where their strengths would fit.',
  communityIntro:
    'Today I lead communications at The Villages Golf & Country Club, a community for people 55 and older. Part of my job is staying in touch with what’s on residents’ minds. When the same question keeps coming up, I know it’s something we need to explain more clearly.',
  location: 'San Jose, California',
  // Headshot shown next to your name in the intro. The file lives in /public. Leave as '' to hide it.
  photo: '/images/anita-leung.jpg',
  // Cartoon version that flips into view when someone hovers over the headshot. Leave as '' to turn it off.
  photoHover: '/images/anita-leung-cartoon.jpg', // made with Nano Banana Pro from the headshot
  // Leave a value as '' to hide that link.
  email: '', // TODO: add the address you want public
  linkedin: 'https://www.linkedin.com/in/anita-leung',
  github: '', // hidden until there are public repos to show: 'https://github.com/anitaleungdev'
  // Put your resume PDF in /public and set the file name here, e.g. 'Anita-Leung-Resume.pdf'.
  resumeFile: '',
  // Google Analytics "Measurement ID" (looks like 'G-XXXXXXXXXX'). Leave as '' to turn analytics off.
  // It only runs on the published site, so your own previews aren't counted.
  googleAnalyticsId: 'G-K337DVE0MB',
  // The giant words at the top of the home page. Keep them short.
  tagline: ['Learn', 'Train', 'Change'],
  // Shown in the black "let's talk" footer on every page.
  contactLine:
    'If you’d like to talk about AI adoption, change management or communications, I’d love to hear from you.',
};

// The small chart drawn on each result card.
//   hours: clock faces, 12 hours each (solid = sure, lighter = the top of a range)
//   people: little figures, e.g. a 3-to-1 vote
//   dots: a grid of dots for a percentage of people
//   beforeAfter: two bars, before and after
export type HighlightChart =
  | { type: 'hours'; solid: number; max: number }
  | { type: 'people'; filled: number; total: number }
  | { type: 'dots'; filled: number; total: number; perRow: number }
  | { type: 'beforeAfter'; before: { value: number; label: string }; after: { value: number; label: string } };

export interface Highlight {
  number: string;
  label: string;
  // Leave it out to show the card without a chart.
  chart?: HighlightChart;
  // Short name shown at the bottom of the card.
  tag: string;
  // The case study the card links to (its file name in src/content/projects, without .md).
  // Leave it out if there's no case study yet; the card just won't be clickable.
  project?: string;
}

// The fanned stack of colored cards at the top of the home page.
// Each card shows one real result. Keep the number short.
export const highlights: Highlight[] = [
  {
    number: '13–15 hrs',
    label: 'saved per newspaper issue after automating page layout',
    // No chart for now; a clock needs two faces for more than 12 hours.
    tag: 'Villager layout',
  },
  {
    number: '8 hrs',
    label: 'saved in a typical week by Wallace, an AI editorial assistant',
    chart: { type: 'hours', solid: 8, max: 8 },
    tag: 'Wallace',
    project: 'wallace',
  },
  {
    number: '65%→34%',
    label: 'residents who hadn’t been able to log in to the new portal, in three months',
    chart: { type: 'beforeAfter', before: { value: 65, label: 'LAUNCH' }, after: { value: 34, label: '3 MOS' } },
    tag: 'Member portal',
    project: 'member-portal',
  },
  {
    number: '3 to 1',
    label: 'vote in favor of the proposed bylaws changes',
    chart: { type: 'people', filled: 3, total: 4 },
    tag: 'Bylaws vote',
  },
  {
    number: '72%',
    label: 'of beta reviewers said content was easy to find in The Villager Online',
    chart: { type: 'dots', filled: 18, total: 25, perRow: 5 }, // 18 of 25 = 72%
    tag: 'Villager Online',
    project: 'villager-online',
  },
];

export const focusAreas = [
  {
    title: 'Change management',
    body: 'Planning how to introduce a change and bring people along with it. I use Prosci’s ADKAR model to think through what people need at each step: knowing why something is changing, wanting to take part, learning how, being able to do it on their own and sticking with it. I’m a Prosci Certified Change Practitioner, trained in a class focused on AI adoption.',
  },
  {
    title: 'Training',
    body: 'Teaching people to use new tools on their own, through hands-on sessions and written guides. That has included a newspaper layout guide for our editors and training volunteers to help their neighbors log in to a new member portal.',
  },
  {
    title: 'Communications',
    body: 'I look for the questions people still have about a change. Then I explain what’s changing, why it matters to them and what they need to know to make a decision.',
  },
  {
    title: 'User experience design',
    body: 'I started in front-end web development and then moved into UX and UI design. A website has to make sense on its own, because no one is there to explain it, and people who are confused stop using it. I learned to follow each step of a customer’s journey, find where people get stuck and keep improving the design based on what they tell me. I bring the same focus to change management, which asks similar questions: Do people understand what’s changing, and can they do it on their own?',
  },
  {
    title: 'Building and testing AI tools',
    body: 'I use Claude to build tools for specific tasks. For our newspaper, I used actual submissions to refine how Wallace handles conflicting dates and when it should flag a question for an editor.',
  },
  {
    title: 'Workflow improvement',
    body: 'Finding the slow, manual steps in how work gets done and fixing them, such as connecting Asana to Adobe InDesign so pages no longer have to be formatted by hand.',
  },
];

// Work samples: communications and training materials.
// Put files in /public/training/ and set `file` to the file name, or set `link` to a
// web address (YouTube, Loom and so on). Samples marked draft: true show only on your
// computer while you work on the site, with a "Draft" label; they stay off the live site.
// The section is hidden on the live site until at least one sample isn't a draft.
export interface WorkSample {
  id?: string;
  linkLabel?: string;
  title: string;
  kind: 'Video' | 'Guide' | 'Template';
  description: string;
  // e.g. '3 min' for a video or '1 page' for a guide.
  length?: string;
  file?: string;
  link?: string;
  draft?: boolean;
}

export const workSamples: WorkSample[] = [
  {
    id: 'resident-guide',
    title: 'Helping residents know who to contact',
    kind: 'Guide',
    description: 'I created a quick-reference guide and handed it out when I spoke at Verano’s monthly district meeting. The first page answers a question residents often ask: “Who do I contact?” Another page explains when to send a letter to the newspaper, ask the board a question or give management feedback. We published pages from the guide several times in The Villager and The Villager Mini, especially the contact page.',
    length: '4 pages',
    link: 'https://alwd.co/resident-guide',
    linkLabel: 'Read the resident guide (PDF)',
  },
  {
    title: 'How to check an AI draft before you send it',
    kind: 'Video',
    description: 'A short screen recording that walks through checking names, dates and facts in a draft Claude wrote.',
    length: 'TODO',
    draft: true,
  },
  {
    title: 'Writing a clear request to Claude',
    kind: 'Guide',
    description: 'A one-page guide for staff who are new to AI tools, with examples of a vague request and a clear one.',
    length: '1 page',
    draft: true,
  },
  {
    title: 'ADKAR plan for rolling out an AI assistant',
    kind: 'Template',
    description: 'A fill-in plan for introducing an AI tool to a team, organized by the five ADKAR steps.',
    draft: true,
  },
];
