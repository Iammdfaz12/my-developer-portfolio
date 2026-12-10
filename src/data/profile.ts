// All site content lives here. Replace every [PLACEHOLDER] with your own details.
// Empty strings ('') hide the related link, image or button.
import {
  siAndroid,
  siAngular,
  siClaude,
  siDart,
  siExpress,
  siFastapi,
  siFirebase,
  siFlutter,
  siGraphql,
  siJavascript,
  siLangchain,
  siMui,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRedux,
  siTailwindcss,
  siTypescript,
} from 'simple-icons'
import type { Profile } from '../types/content'

export const profile: Profile = {
  name: 'Mohamed Fazil',
  brand: { text: 'MF', accent: 'OS' },
  role: 'Full-stack Developer',
  location: 'Bengaluru, India',
  timeZone: 'Asia/Kolkata',
  status: 'Available for freelance',
  photo: '/avatar.webp',
  cvUrl: '/cv.pdf',
  facts: [
    { label: 'Experience', value: '2+ years' },
    { label: 'Focus', value: 'Web, SaaS & mobile apps' },
    { label: 'Response time', value: '< 24h' },
  ],
  headline: 'Building secure, fast products for web and mobile.',
  bio: [
    "I'm a full-stack developer with 2+ years of experience building SaaS platforms, mobile apps, APIs and websites, from database design and system architecture to the user interface. At SecurEyes, I build enterprise governance, risk and compliance (GRC) products, including Sastrum, an integrated GRC platform, with AI-powered search and assistants. I also deliver freelance web and mobile projects.",
    "I care about clean, maintainable code, fast interfaces, clear user experience and security by default. I'm available for freelance projects and open to new roles.",
  ],
  quote: 'Good software is fast, secure and easy to change.',
  principles: [
    'Understand the problem first',
    'Clear scope, clear updates',
    'Secure by default',
    'Fast on every device',
    'Readable, documented code',
    'Own the outcome',
  ],
  stats: [
    { value: '2+', label: 'Years of experience' },
    { value: '30+', label: 'Technologies used' },
    { value: '3', label: 'Enterprise products' },
    { value: '2', label: 'Freelance SaaS products' },
    { value: '3+', label: 'Clients' },
    { value: '1', label: 'Industry award received' },
  ],
  // Levels: Advanced = 8, Intermediate = 6, Beginner = 4 (out of 10). Icon left out = generic code icon.
  skills: [
    {
      title: 'Frontend',
      items: [
        { name: 'Angular', icon: siAngular, proficiency: 'Advanced', years: 2, level: 8 },
        { name: 'React', icon: siReact, proficiency: 'Advanced', years: 2, level: 8 },
        { name: 'TypeScript', icon: siTypescript, proficiency: 'Advanced', years: 2, level: 8 },
        { name: 'JavaScript', icon: siJavascript, proficiency: 'Advanced', years: 2, level: 8 },
        { name: 'Next.js', icon: siNextdotjs, proficiency: 'Intermediate', years: 1, level: 6 },
        { name: 'Tailwind CSS', icon: siTailwindcss, proficiency: 'Advanced', years: 2, level: 8 },
        { name: 'Redux', icon: siRedux, proficiency: 'Intermediate', years: 2, level: 6 },
        { name: 'Material UI', icon: siMui, proficiency: 'Intermediate', years: 2, level: 6 },
      ],
    },
    {
      title: 'Backend',
      items: [
        { name: 'Node.js', icon: siNodedotjs, proficiency: 'Advanced', years: 2, level: 8 },
        { name: 'Express.js', icon: siExpress, proficiency: 'Advanced', years: 2, level: 8 },
        { name: 'Python', icon: siPython, proficiency: 'Intermediate', years: 2, level: 6 },
        { name: 'FastAPI', icon: siFastapi, proficiency: 'Intermediate', years: 1, level: 6 },
        { name: 'GraphQL', icon: siGraphql, proficiency: 'Intermediate', years: 1, level: 6 },
        { name: 'MS SQL Server', proficiency: 'Advanced', years: 2, level: 8 },
        { name: 'PostgreSQL', icon: siPostgresql, proficiency: 'Intermediate', years: 1, level: 6 },
        { name: 'Redis', icon: siRedis, proficiency: 'Intermediate', years: 1, level: 6 },
      ],
    },
    {
      title: 'Mobile',
      items: [
        { name: 'Flutter', icon: siFlutter, proficiency: 'Intermediate', years: 2, level: 6 },
        { name: 'Dart', icon: siDart, proficiency: 'Intermediate', years: 2, level: 6 },
        { name: 'Firebase', icon: siFirebase, proficiency: 'Intermediate', years: 2, level: 6 },
        { name: 'Android', icon: siAndroid, proficiency: 'Intermediate', years: 1, level: 6 },
      ],
    },
    {
      title: 'AI',
      items: [
        { name: 'LangChain', icon: siLangchain, proficiency: 'Intermediate', years: 1, level: 6 },
        { name: 'RAG pipelines', proficiency: 'Intermediate', years: 1, level: 6 },
        { name: 'LLM chatbots', proficiency: 'Intermediate', years: 1, level: 6 },
        { name: 'Claude Code', icon: siClaude, proficiency: 'Advanced', years: 1, level: 8 },
      ],
    },
  ],
  tags: [
    {
      title: 'Tools',
      items: ['Git', 'GitHub Actions', 'Docker', 'Postman', 'RabbitMQ', 'Grafana', 'MySQL', 'MongoDB'],
    },
    {
      title: 'Engineering',
      items: ['REST APIs', 'SQL tuning', 'CI/CD', 'Multi-tenancy', 'Testing', 'Agile', 'Web performance', 'System design'],
    },
  ],
  experience: [
    {
      period: 'Mar 2025 — Present',
      role: 'Junior Full Stack Developer',
      company: 'SecurEyes Techno Services',
      summary:
        'Build and maintain enterprise SaaS governance, risk and compliance (GRC) applications across the frontend, backend and database, from requirements to production.',
      highlights: [
        'Work across three GRC products: Sastrum (integrated GRC platform), TPTrac (third-party risk tracking) and RiskTrac (risk tracking).',
        'Build features end to end with Angular, Next.js, Node.js, FastAPI, GraphQL and PostgreSQL.',
        'Added AI features to enterprise products: RAG-based search, document validation and an LLM chatbot.',
        'Designed REST and GraphQL APIs, database schemas and scheduled jobs that automate risk and compliance workflows.',
        'Wrote and optimised SQL queries and stored procedures across MS SQL Server, MySQL and PostgreSQL.',
        'Received the Rising Star Award (Sep 2025).',
      ],
    },
    {
      period: 'Jan 2025 — Present',
      role: 'Full Stack Web & Mobile Developer',
      company: 'Freelance',
      summary:
        'Design and deliver custom web and mobile applications for clients, from requirements and solution design to deployment and maintenance.',
      highlights: [
        'Built PictaBills, a multi-tenant SaaS billing and workshop platform with React, FastAPI and PostgreSQL, with a separate database per tenant.',
        'Built PictaAds, a marketing site for a digital agency with React and Vite on Firebase; an image pipeline cut its assets from 90 MB to 2.3 MB.',
        'Set up CI/CD with GitHub Actions, container image scanning and automatic deploys with database snapshots.',
        'Built The Caring Souls, a home nursing care platform with a React web app and a Flutter mobile app sharing one Firebase backend for sign-in, scheduling and bookings.',
        'Built web and mobile apps with React, Flutter, Node.js and Firebase.',
      ],
    },
  ],
  projects: [
    {
      name: 'PictaBills',
      builtAt: 'Freelance',
      sketch: 'billing',
      type: 'SaaS',
      kind: 'Multi-tenant SaaS platform',
      summary:
        'Multi-tenant SaaS for bike workshops: job cards, billing, inventory and reports, with a separate database for each workshop.',
      stack: ['React', 'FastAPI', 'PostgreSQL', 'Docker'],
      cover: '',
      links: { live: '', repo: '' },
    },
    {
      name: 'PictaAds',
      builtAt: 'Freelance',
      sketch: 'agency',
      type: 'Web',
      kind: 'Agency marketing website',
      summary:
        'Marketing platform for a digital agency: 7 responsive pages, light and dark themes, case studies and serverless contact forms.',
      stack: ['React', 'Vite', 'Tailwind CSS', 'Firebase'],
      cover: '',
      links: { live: 'https://pictaads.com/', repo: '' },
    },
    {
      name: 'The Caring Souls',
      builtAt: 'Freelance',
      sketch: 'booking',
      type: 'Web + Mobile',
      kind: 'Healthcare booking platform',
      summary:
        'Home nursing care platform: a web app and a Flutter mobile app for booking and managing nursing services, on one shared Firebase backend.',
      stack: ['React', 'Tailwind CSS', 'Flutter', 'Firebase'],
      cover: '',
      // no public link for this project
      links: { live: '', repo: '' },
    },
    {
      name: 'Sastrum',
      builtAt: 'SecurEyes',
      sketch: 'grc',
      type: 'GRC',
      kind: 'Integrated GRC platform',
      summary:
        'Integrated governance, risk and compliance (GRC) platform, built from the ground up, with an AI assistant for users.',
      stack: ['Next.js', 'FastAPI', 'GraphQL', 'PostgreSQL'],
      cover: '',
      links: { live: '', repo: '' },
    },
    {
      name: 'TPTrac',
      builtAt: 'SecurEyes',
      sketch: 'vendor',
      type: 'GRC',
      kind: 'Third-party risk management',
      summary: 'Third-party tracking system for vendor governance and compliance, with AI document review and search.',
      stack: ['Angular', 'Node.js', 'Express.js', 'MS SQL Server'],
      cover: '',
      links: { live: '', repo: '' },
    },
    {
      name: 'RiskTrac',
      builtAt: 'SecurEyes',
      sketch: 'risk',
      type: 'GRC',
      kind: 'Risk management system',
      summary: 'Risk tracking system for identifying, assessing and tracking organisational risks, with automated workflows.',
      stack: ['Angular', 'Node.js', 'Express.js', 'MS SQL Server'],
      cover: '',
      links: { live: '', repo: '' },
    },
  ],
  process: [
    {
      name: 'Discover',
      text: 'I learn your goals, users and constraints before writing any code.',
      gives: ['Requirements', 'Scope'],
    },
    {
      name: 'Plan',
      text: 'We agree the scope, milestones and technical approach.',
      gives: ['Project plan', 'Milestones'],
    },
    {
      name: 'Build',
      text: 'I build in small, reviewable steps and share progress regularly.',
      gives: ['Progress updates', 'Demo builds'],
    },
    {
      name: 'Test',
      text: 'Functional, performance and security checks before release.',
      gives: ['Tested release'],
    },
    {
      name: 'Launch & support',
      text: 'I deploy, monitor and fix issues, and hand over documentation.',
      gives: ['Live product', 'Docs'],
    },
  ],
  // Web3Forms. The access key is public by design (it only lets people send you messages).
  // Messages go to the inbox of the Web3Forms account; change it in the Web3Forms dashboard.
  // When the site goes live, set the form's Website URL in Web3Forms to the live domain.
  formEndpoint: 'https://api.web3forms.com/submit',
  formAccessKey: 'c9169b0b-42d9-4ad2-b7bd-b3a8029a2282',
  contactHeadline: 'Start a conversation',
  contactText: [
    'Looking for a full-stack developer for a role or a project? Tell me what you need and when.',
    'Available for freelance work and open to new full-time opportunities. I reply within 24 hours.',
  ],
  contact: [
    { label: 'Email', value: 'alaudeenfazil2002@gmail.com', href: 'mailto:alaudeenfazil2002@gmail.com' },
    { label: 'GitHub', value: 'github.com/Iammdfaz12', href: 'https://github.com/Iammdfaz12' },
    { label: 'LinkedIn', value: 'linkedin.com/in/iammdfaz1206', href: 'https://www.linkedin.com/in/iammdfaz1206' },
    { label: 'X / Twitter', value: 'x.com/iammdfaz', href: 'https://x.com/iammdfaz' },
    { label: 'Location', value: 'Bengaluru, India' },
  ],
}

/**
 * Page sections, in order. Drives the nav, the 001–009 numbering, each frame's
 * "[ TITLE / 00N ]" label and the tagline on the right of the frame.
 */
export const sections = [
  { id: 'profile', label: 'Developer profile', title: 'Developer_profile', tagline: '' },
  { id: 'biography', label: 'Biography', title: 'Biography', tagline: '' },
  { id: 'principles', label: 'Principles', title: 'Principles', tagline: '' },
  { id: 'performance', label: 'Performance data', title: 'Performance_data', tagline: '' },
  { id: 'stack', label: 'Tech stack', title: 'Tech_stack', tagline: '' },
  { id: 'experience', label: 'Experience', title: 'Experience_log', tagline: 'Products, platforms and teams.' },
  { id: 'projects', label: 'Projects', title: 'Project_archive', tagline: 'Selected work.' },
  { id: 'process', label: 'Process', title: 'Work_protocol', tagline: 'From idea to launch.' },
  { id: 'contact', label: 'Contact', title: 'Contact_protocol', tagline: 'Start a conversation.' },
] as const

export type SectionId = (typeof sections)[number]['id']
