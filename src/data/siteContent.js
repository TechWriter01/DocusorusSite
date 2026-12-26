export const TOPICS = [
  {id: 'all', label: 'All'},
  {id: 'technical-writing', label: 'Technical Writing'},
  {id: 'ai', label: 'AI'},
  {id: 'doc-samples', label: 'Doc Samples'},
];

export const POSTS = [
  {
    slug: '/blog/ai-safety-basics',
    title: 'AI Safety Basics: What Every Builder and Writer Should Know',
    date: 'Dec 25, 2026',
    readingTime: '3 min read',
    topic: 'ai',
    topicLabel: 'AI',
    featured: true,
    excerpt:
      'A clear, practical introduction to AI safety—covering reliability, alignment, prompt injection, and human oversight.',
    keywords: 'hallucinations rag alignment prompt injection oversight safety checklist',
  },
  {
    slug: '/blog/working-with-ai-writing-tools',
    title: 'AI can draft. Your judgment still does the work.',
    date: 'Dec 18, 2026',
    readingTime: '2 min read',
    topic: 'ai',
    topicLabel: 'AI',
    featured: false,
    excerpt:
      'A practical way to use AI in a writing workflow without handing over accuracy, context, or accountability.',
    keywords: 'ai writing workflow draft judgment editing accuracy',
  },
  {
    slug: '/blog/write-for-the-question',
    title: 'Write documentation for the question, not the feature',
    date: 'Dec 18, 2026',
    readingTime: '2 min read',
    topic: 'technical-writing',
    topicLabel: 'Technical Writing',
    featured: false,
    excerpt:
      'A reader-first way to structure technical documentation around the task someone needs to complete.',
    keywords: 'documentation developer experience task oriented guide structure scanning',
  },
];

export const DOC_SAMPLES = [
  {
    slug: '/docs',
    title: 'Documentation Samples Overview',
    category: 'Portfolio',
    readingTime: '2 min read',
    excerpt:
      'Selected technical writing samples covering API & developer guides, task-oriented user guides, and AI workflow documentation.',
    keywords: 'docs portfolio api developer guides user guides ai workflow',
  },
];

export const AUTHOR_PROFILE = {
  name: 'Vikas',
  role: 'Technical Writer & AI Practitioner',
  initials: 'V',
  bio: 'I write about technical documentation, emerging software trends, and practical AI workflows—focused on turning complex ideas into clear, trustworthy writing.',
  focusAreas: ['Technical Writing', 'AI Learnings & Safety', 'Software Trends'],
  links: [
    {label: 'All Posts', to: '/blog'},
    {label: 'Doc Samples', to: '/docs'},
    {label: 'Archive', to: '/blog/archive'},
  ],
};
