```ts
/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Rohit Kumar', // shown in navbar, footer, hero, about
  pageTitle: 'Rohit Kumar – AI / ML Engineer', // browser tab title
  role: 'AI / ML Engineer', // footer subtitle
  email: 'rohitkumarsunny11@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '919693340811',
  whatsappMessage: 'Hi, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'AI & ML ENGINEER • PYTHON DEVELOPER',
  headline: 'ROHIT KUMAR', // big text, use CAPS
  roles: ['AI / ML ENGINEER', 'PYTHON DEVELOPER'] as [string, string],
  tagline: 'I turn mathematics and Python into intelligent tools, automations and web apps that solve real problems.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of Rohit Kumar',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'TURNING MATHEMATICS AND CODE INTO INTELLIGENT AI SOLUTIONS',
  redWords: ['INTELLIGENT', 'AI', 'SOLUTIONS'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'AI / ML Engineer · Python Developer · Mathematics Undergraduate',
  portrait: '/media/profile.webp', // 4:5 portrait photo
  portraitAlt: 'Portrait of Rohit Kumar',
  portraitCaption: 'AI / ML Engineer', // small red text under the name on the photo
  paragraphs: [
    "I'm Rohit Kumar, a Mathematics undergraduate and aspiring AI & Machine Learning developer. I build with Python and enjoy creating web experiences, logic-driven tools and intelligent software from scratch.",
    'My math background shapes how I work: I break problems down, reason through them step by step, and automate whatever can be automated. I am looking for projects and opportunities where I can build AI-powered products and keep growing as an engineer.',
  ],
  technologies: ['Python', 'JavaScript', 'React', 'NumPy', 'Pandas', 'Git & GitHub'],
  focus: [
    'Artificial Intelligence & Machine Learning',
    'Python Development & Automation',
    'Data Analysis & Mathematical Modeling',
  ],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/rohitkumarsunny11-cloud' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohit-kumar-9360b3230' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Python Development', category: 'Python · Automation · Scripting', level: 'Advanced' },
  { name: 'Mathematical Modeling', category: 'Statistics · Logic · Problem Solving', level: 'Advanced' },
  { name: 'AI & Machine Learning', category: 'Agentic AI · Google AI Studio · AI APIs', level: 'Proficient' },
  { name: 'Data Analysis', category: 'NumPy · Pandas · Visualization', level: 'Proficient' },
  { name: 'Web Development', category: 'React · JavaScript · HTML5 · CSS3', level: 'Proficient' },
  { name: 'Version Control', category: 'Git · GitHub', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = [
  'Python',
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Git',
  'GitHub',
  'NumPy',
  'Pandas',
  'AI Tools',
];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'typenova',
    kind: 'software',
    title: 'TypeNova',
    subtitle: 'Typing Speed Test, Arcade & Python Coding Academy',
    category: 'Web App',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description:
      'A futuristic platform that combines WPM typing tests, arcade typing games and topic-wise Python lessons. I built it with real-time progress tracking so learners can see their improvement.',
    tags: ['React', 'TypeScript', 'Vite', 'Kotlin', 'Jetpack Compose'],
    liveUrl: 'https://typenova-999.vercel.app/',
    repoUrl: 'https://github.com/rohitkumarsunny11-cloud/Typenova-',
  },
  {
    id: 'mathematics-quest',
    kind: 'software',
    title: 'Mathematics Quest',
    subtitle: 'Interactive Brain Training & Math Challenge App',
    category: 'Android App',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description:
      'An educational Android game that sharpens mental calculation speed, logical reasoning and problem-solving through timed challenges. I designed the logic algorithms behind the questions and difficulty.',
    tags: ['Kotlin', 'Android SDK', 'Logic Algorithms'],
    repoUrl: 'https://github.com/rohitkumarsunny11-cloud/Mathematics-Quest',
  },
  {
    id: 'fire-arena',
    kind: 'software',
    title: 'Fire Arena',
    subtitle: 'Esports Tournament & Match Management App',
    category: 'Android App',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description:
      'An AI-assisted esports platform where organizers create tournaments, register teams and schedule matches, while players follow live leaderboards. I handled the app design and the AI-assisted build.',
    tags: ['Android', 'UI/UX Design', 'AI Tools'],
    // TODO: replace with the Fire Arena repo link once it is public
    repoUrl: 'https://github.com/rohitkumarsunny11-cloud',
  },
  {
    id: 'jarvis-ai-virtual-assistant',
    kind: 'software',
    title: 'Jarvis AI Virtual Assistant',
    subtitle: 'Voice-Activated Personal Desktop & Task Assistant',
    category: 'Python / AI',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description:
      'A Python virtual assistant that runs voice commands, automates daily workflows, answers questions and performs quick web searches. I built it to save time on repetitive desktop tasks.',
    tags: ['Python', 'SpeechRecognition', 'AI APIs'],
    // TODO: replace with the Jarvis repo link once it is public
    repoUrl: 'https://github.com/rohitkumarsunny11-cloud',
  },
  {
    id: 'agentic-ai-workflow-explorer',
    kind: 'software',
    title: 'Agentic AI Workflow Explorer',
    subtitle: 'Autonomous Task Execution & AI Agent Prototype',
    category: 'AI Agents',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description:
      'Goal-oriented AI agent workflows that break complex instructions into steps, automate research and help with coding and study summaries. A prototype for exploring how autonomous agents plan and execute tasks.',
    tags: ['Python', 'Agentic AI', 'Google AI Studio'],
    // TODO: replace with the Agentic AI repo link once it is public
    repoUrl: 'https://github.com/rohitkumarsunny11-cloud',
  },
  {
    id: '3d-developer-portfolio',
    kind: 'software',
    title: '3D Developer Portfolio',
    subtitle: 'Interactive Red-and-Black 3D Portfolio Website',
    category: 'Web App',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description:
      'A modern 3D portfolio that showcases my mathematics background, Python projects and AI/ML journey. It uses smooth 3D scenes and GSAP animations for an immersive feel.',
    tags: ['React', 'Three.js', 'GSAP', 'TypeScript'],
    repoUrl: 'https://github.com/rohitkumarsunny11-cloud/Glass_shardportfolio_template',
  },
];

/* ───────────── 8. SERVICES & PRICING ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Python Scripting & Task Automation', priceLabel: 'Starts from', price: '₹1,500', featured: true },
  { id: 'service-2', title: 'Custom Web Application & Portfolio Development', priceLabel: 'Starts from', price: '₹2,500', featured: false },
  { id: 'service-3', title: 'AI Agent & Prompt Workflow Setup', priceLabel: 'Starts from', price: '₹2,000', featured: false },
  { id: 'service-4', title: 'Data Analysis & Statistical Visualization', priceLabel: 'Starts from', price: '₹1,800', featured: false },
  { id: 'service-5', title: 'Mathematics & Python 1-on-1 Tutoring', priceLabel: 'Per hour', price: '₹400', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 6, suffix: '+', label: 'Projects Built' },
  { id: 'stat-2', value: 10, suffix: '+', label: 'Technologies Used' },
  { id: 'stat-3', value: 5, suffix: '', label: 'Core Services' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
```
