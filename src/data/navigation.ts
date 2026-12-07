export const primaryNav = [
  { href: '/governance', label: 'Governance' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/regulation', label: 'Regulation' },
  { href: '/pilot', label: 'Pilot' },
  { href: '/investors', label: 'Investors' },
  { href: '/about', label: 'About' },
] as const;

export const footerNav = {
  product: [
    { href: '/governance', label: 'Record · Prove · Stop' },
    { href: '/how-it-works', label: 'How it works' },
    { href: '/demo', label: 'Demo' },
    { href: '/pilot', label: 'Pilot programme' },
  ],
  company: [
    { href: '/about', label: 'About' },
    { href: '/investors', label: 'Investors' },
    { href: '/regulation', label: 'Regulation & security' },
  ],
  contact: [
    { href: 'mailto:hello@finuraai.org', label: 'hello@finuraai.org' },
    { href: 'mailto:pilot@finuraai.org', label: 'pilot@finuraai.org' },
  ],
} as const;

export const site = {
  name: 'FINURA AI',
  domain: 'tatikunta.github.io',
  url: 'https://tatikunta.github.io/finuraai-preview',
  tagline: 'Intelligence proposes. Finura decides.',
  description:
    'FINURA is the governance layer for AI agents in Indian banking: it records every step an agent takes, proves why each action was taken, and stops it when something looks wrong.',
  email: 'hello@finuraai.org',
  pilotEmail: 'pilot@finuraai.org',
} as const;
