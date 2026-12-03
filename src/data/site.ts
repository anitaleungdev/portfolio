// Edit this file to change your name, headline and links across the whole site.
export type IntroBlock = string | { list: { label: string; text: string }[] };

export const site = {
  name: 'Anita Leung',
  // Short line shown above your name.
  eyebrow: 'AI adoption · Change management · Training · Communications',
  // Line under your name in the hero.
  headline: 'I help people learn new AI tools and make them part of their work.',
  location: 'San Jose, California',
  // Shown under the headline in the intro. Each text item is one paragraph.
  // Wrap words in == to give them a highlighter stroke, like ==this==.
  // A { list: [...] } item becomes a bulleted list; each bullet has a bold label and its text.
  intro: [
    'I love ==tools== that make life easier, and I love teaching ==people== how to use them.',
    'I started my career in front-end web development and web design, using both to help people find information online. As UX and UI design became more established, I naturally moved into that field, focusing on making digital products easier and more intuitive to use.',
    'AI enablement was the next step along that same path. The tools have changed, but my focus remains the same: helping people use technology to make their lives and work easier.',
    'I’ve always enjoyed exploring digital tools and software. I often spend my free time experimenting with technology to see how it can improve efficiency, simplify processes or solve everyday problems.',
    'For small businesses, that means understanding how your team works, identifying where AI can be useful, building solutions around your existing workflows and teaching your staff how to use them independently.',
    'At The Villages Golf and Country Club, I build AI tools for our Communications team and train staff to use them in their daily work. Some of my projects include:',
    {
      list: [
        {
          label: 'AI editorial assistant',
          text: 'I built Wallace, an AI assistant that organizes our newspaper’s editorial inbox, creates tasks in Asana for incoming articles and sends confirmation emails to authors.',
        },
        {
          label: 'Newspaper production',
          text: 'I developed a workflow where Claude pulls articles from Asana and creates the initial newspaper layout, which our editorial team reviews and finalizes.',
        },
        {
          label: 'Website redevelopment',
          text: 'I rebuilt The Villager Online using Claude Code, incorporating resident feedback to make the newspaper easier to read and navigate.',
        },
      ],
    },
    'Beyond building tools, I also lead training sessions, develop user guides and create instructional presentations. I want people to understand the tools they’re using, feel comfortable with them and eventually be able to use them without my help.',
  ] as IntroBlock[],
  // Headshot shown next to your name in the intro. The file lives in /public. Leave as '' to hide it.
  photo: '/images/anita-leung.jpg',
  // Cartoon version that flips into view when someone hovers over the headshot. Leave as '' to turn it off.
  photoHover: '/images/anita-leung-cartoon.jpg', // made with Nano Banana Pro from the headshot
  // Leave a value as '' to hide that link.
  email: 'anita@anitaleung.com',
  linkedin: 'https://www.linkedin.com/in/anita-leung',
  github: '', // hidden until there are public repos to show: 'https://github.com/anitaleungdev'
  // Put your resume PDF in /public and set the file name here, e.g. 'Anita-Leung-Resume.pdf'.
  resumeFile: '',
  // Google Analytics "Measurement ID" (looks like 'G-XXXXXXXXXX'). Leave as '' to turn analytics off.
  // It only runs on the published site, so your own previews aren't counted.
  googleAnalyticsId: 'G-K337DVE0MB',
  // The giant line at the top of the home page. Keep it short; it shows exactly as typed here.
  tagline: 'Making AI work for people.',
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

// "How I help," in the order Anita works through a project: understand the people,
// find the slow steps, build and test, then help people adopt it.
// The numbers (01, 02 ...) are added automatically from the order here.
// A list of strings shows as separate paragraphs.
export const focusAreas = [
  {
    title: 'Design thinking',
    body: [
      'My background in UX/UI design helps me see change from the perspective of the people experiencing it. Before introducing a new tool or process, I take time to understand how people currently work, what frustrates them and where they might struggle.',
      'I gather feedback through conversations, observations and surveys using tools like SurveyMonkey. This helps me identify what is working, what isn’t and where I need to adjust my approach.',
    ],
  },
  {
    title: 'Workflow improvement',
    body: [
      'I look at how work gets done, identify repetitive or time-consuming steps and determine where AI or automation can help.',
      'For example, I developed a workflow where Claude pulls articles from Asana and creates the initial newspaper layout, allowing our editors to spend less time on manual formatting and more time on editorial work where a human is needed.',
    ],
  },
  {
    title: 'AI development and integration',
    body: [
      'I build and test AI tools using real tasks my team handles every day. I work with Claude Cowork, Claude Code and Claude Console to develop practical solutions that fit existing business workflows.',
      'I use Model Context Protocol (MCP) and integration platforms like Composio to connect AI with existing business applications and services, including Microsoft 365, Gmail, Asana, Superhuman Docs, AWS, Figma, Adobe, Dropbox, GitHub and web hosting platforms.',
      'I test and refine these solutions before introducing them into daily workflows, with a focus on reducing manual work and making tools easier for people to use.',
    ],
    // Optional table hidden behind a "See the tools I use" link under the text.
    tools: [
      { category: 'AI development', items: 'Claude Cowork, Claude Code, Claude Console' },
      { category: 'AI integration', items: 'MCP, Composio' },
      { category: 'Productivity and collaboration', items: 'Microsoft 365, Gmail, Asana, Superhuman Docs' },
      { category: 'Design and creative', items: 'Figma, Adobe' },
      { category: 'Cloud infrastructure and storage', items: 'AWS, Dropbox, web hosting' },
      { category: 'Development and version control', items: 'GitHub' },
    ],
  },
  {
    title: 'Change management',
    body: [
      'Introducing a new tool is only one part of change. I help people understand why a change is needed, prepare for it and make it part of their daily work. I use Prosci’s ADKAR model to identify barriers to adoption and determine what support people need along the way.',
    ],
    // A small badge shown beside a line of text, after the paragraphs above.
    // Add `link` (for example, a Credly badge page) to make the badge clickable.
    badge: {
      image: '/images/prosci-change-practitioner.png',
      alt: 'Prosci Certified Change Practitioner badge',
      text: 'I’m a Prosci Certified Change Practitioner, trained in a class focused on AI adoption.',
      link: 'https://www.credly.com/badges/7be8579d-f363-4326-81c5-023d0e494a58/public_url',
    },
  },
  {
    title: 'Communications',
    body: 'My experience in communications helps me explain complicated information in a way that makes sense to people. I think about what people need to know, what concerns they might have and how a change will affect their work. I keep people informed throughout the process so they know what to expect and what to do next.',
  },
  {
    title: 'Training',
    body: 'I teach people how to use new tools through hands-on training, live demonstrations and step-by-step guides. I give people opportunities to practice, ask questions and learn at their own pace. My goal is to help them become comfortable enough to use the tools independently.',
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
