// Edit this file to change your name, headline and links across the whole site.
export const site = {
  name: 'Anita Leung',
  // Short line shown above your name.
  eyebrow: 'AI adoption · Change management · Communications · UX design',
  // Line under your name in the hero.
  headline: 'I build AI tools with Claude and help people adopt them.',
  // One or two sentences for the hero intro.
  intro:
    'I lead a communications team and have 14 years of experience in web and UX design. I’ve done independent and contract work since 2015, on projects for companies including Apple, Dell EMC and HP. I built tools with Claude and trained our editors to use them to check incoming stories and lay out the newspaper. The AI editorial assistant alone saves an estimated eight staff hours in a typical week.',
  location: 'San Jose, California',
  // Leave a value as '' to hide that link.
  email: '', // TODO: add the address you want public
  linkedin: 'https://www.linkedin.com/in/anita-leung',
  github: 'https://github.com/anitaleungdev',
  // Put your resume PDF in /public and set the file name here, e.g. 'Anita-Leung-Resume.pdf'.
  resumeFile: '',
  // The giant words at the top of the home page. Keep them short.
  tagline: ['Build', 'Train', 'Change'],
  // Names shown in the "Projects for" row on the home page.
  projectsFor: ['Apple', 'Dell EMC', 'HP', 'The Villages'],
  // Shown in the black "let's talk" footer on every page.
  contactLine:
    'If you’d like to talk about AI adoption, change management or communications, I’d love to hear from you.',
};

// The small chart drawn on each result card.
//   hours: one square per hour (solid = sure, dashed = the top of a range)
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
  chart: HighlightChart;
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
    chart: { type: 'hours', solid: 13, max: 15 },
    tag: 'Villager layout',
  },
  {
    number: '65%→34%',
    label: 'residents who hadn’t been able to log in to the new portal, in three months',
    chart: { type: 'beforeAfter', before: { value: 65, label: 'LAUNCH' }, after: { value: 34, label: '3 MOS' } },
    tag: 'Member portal',
    project: 'member-portal',
  },
  {
    number: '8 hrs',
    label: 'saved in a typical week by Wallace, an AI editorial assistant',
    chart: { type: 'hours', solid: 8, max: 8 },
    tag: 'Wallace',
    project: 'wallace',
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
    chart: { type: 'dots', filled: 36, total: 50, perRow: 10 },
    tag: 'Villager Online',
    project: 'villager-online',
  },
];

export const focusAreas = [
  {
    title: 'AI automation',
    body: 'Building Claude assistants that take repetitive work off people’s plates, like turning emailed articles into assignments and checking event details before they go to print.',
  },
  {
    title: 'Workflow improvement',
    body: 'Finding the slow, manual steps in how work gets done and fixing them, such as connecting Asana to Adobe InDesign so pages no longer have to be formatted by hand.',
  },
  {
    title: 'Training',
    body: 'Writing guides and training staff so they can use new tools on their own, from a newspaper layout guide to volunteer-led coaching for a member portal.',
  },
  {
    title: 'Change management',
    body: 'Planning how to introduce a change and bring people along with it. I’m a Prosci Certified Change Practitioner, trained in a class focused on AI adoption, and I advise leaders on how to explain changes to their community.',
  },
  {
    title: 'Communications',
    body: 'I look for the questions people still have about a change. Then I explain what’s changing, why it matters to them and what they need to know to make a decision.',
  },
  {
    title: 'UX design',
    body: 'Fourteen years of web and UX design, including the warranty and repair system AppleCare uses at Apple and enterprise web portals for Dell EMC and HP.',
  },
];
