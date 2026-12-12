export const site = {
  name: 'FINURA AI',
  domain: 'tatikunta.github.io',
  url: 'https://tatikunta.github.io/finuraai-preview',
  tagline: 'AI agents propose. FINURA decides.',
  description:
    'FINURA is one governance engine for AI agents across every industry — powered by the FINURA Cognitive Intelligence Engine. It works with your agents wherever they are in the workflow. Every step recorded, every action proven, anything suspicious stopped.',
  email: 'hello@finuraai.org',
  pilotEmail: 'pilot@finuraai.org',
  location: 'Hyderabad, India',
} as const;

export const mainNav = [
  { label: 'How it works', href: '/#pillars' },
  { label: 'Demo', href: '/#demo' },
  { label: 'Where it fits', href: '/#fits' },
  { label: 'Company', href: '/company/' },
] as const;

export const team = [
  {
    name: 'Ashish Tatikunta',
    role: 'Founder & CEO',
    linkedin: 'https://www.linkedin.com/in/ashish-tatikunta-30642a192',
  },
  {
    name: 'Harshita P',
    role: 'Co-founder',
    linkedin: 'https://www.linkedin.com/in/harshita-p',
  },
] as const;

/** Example domains where agents act — not customers or traction claims. */
export const industryExamples = [
  'IT & SaaS ops',
  'Customer support',
  'Finance operations',
  'Healthcare & insurance admin',
] as const;
