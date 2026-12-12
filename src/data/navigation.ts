export const site = {
  name: 'FINURA AI',
  domain: 'tatikunta.github.io',
  url: 'https://tatikunta.github.io/finuraai-preview',
  tagline: 'AI agents propose. FINURA decides.',
  description:
    'FINURA is universal, global Governance for AI Agents, powered by the FINURA Cognitive Intelligence Engine. Every step recorded, every action proven, anything suspicious stopped.',
  email: 'hello@finuraai.org',
  pilotEmail: 'pilot@finuraai.org',
  location: 'Hyderabad, India',
} as const;

export const mainNav = [
  { label: 'How it works', href: '/#pillars' },
  { label: 'Demo', href: '/#demo' },
  { label: 'Phase 1', href: '/#phase-1' },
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
