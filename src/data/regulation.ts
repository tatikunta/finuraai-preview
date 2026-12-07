export type RegulationRow = {
  source: string;
  what: string;
  pillars: Array<'RECORD' | 'PROVE' | 'STOP'>;
  href: string;
  note?: string;
  effective?: string;
};

export const regulationRows: RegulationRow[] = [
  {
    source: 'RBI FREE-AI Committee Report (13 Aug 2025)',
    what: 'Seven sutras including People First (final authority rests with humans), Accountability, and Understandable by Design. A report with 26 recommendations — not a binding direction.',
    pillars: ['STOP', 'RECORD', 'PROVE'],
    href: 'https://www.rbi.org.in/scripts/FS_Publications.aspx?id=1306',
    note: 'Aligned to the direction of RBI’s FREE-AI framework.',
  },
  {
    source: 'RBI (Digital Lending) Directions, 2025, para 9',
    what: 'Disbursal only to the borrower’s own account, never a third party or LSP account.',
    pillars: ['STOP'],
    href: 'https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12848',
  },
  {
    source:
      'RBI NBFC Responsible Business Conduct (Third Amendment) Directions, 2026',
    what: 'Contact hours 08:00–19:00; calls documented and content recorded for six months.',
    pillars: ['RECORD', 'STOP'],
    href: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13672',
    effective: 'Effective 1 Jan 2027',
  },
  {
    source: 'RBI Master Directions on Fraud Risk Management, 2024',
    what: 'Early warning signals; natural justice (show-cause, 21 days, reasoned order) before declaring fraud.',
    pillars: ['PROVE', 'STOP'],
    href: 'https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12702',
  },
  {
    source: 'DPDP Act 2023 / DPDP Rules 2025',
    what: 'Data-fiduciary duties and consent-manager regime. Pilot handling is built toward these duties from day one.',
    pillars: ['RECORD'],
    href: 'https://www.meity.gov.in/documents/act-and-rules/digital-personal-data-protection-act-2023',
    effective:
      'Consent managers in force since 13 Nov 2026 · Data-fiduciary duties commence 13 May 2027',
  },
  {
    source: 'RBI NBFC-Account Aggregator Master Direction, 2016',
    what: 'Consent artefact: standardised, logged, auditable, verifiable.',
    pillars: ['RECORD'],
    href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10598',
  },
  {
    source: 'MeitY India AI Governance Guidelines (5 Nov 2025)',
    what: 'Human-in-the-loop at critical decisions; circuit breakers where speed prevents oversight.',
    pillars: ['STOP'],
    href: 'https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2186639&lang=2&reg=3',
  },
];
