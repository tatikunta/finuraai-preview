export const pillars = [
  {
    id: 'record',
    name: 'RECORD',
    title: 'Every step an agent takes is written down.',
    body: 'What it saw, what it planned, which policy applied, what it did — each stage lands in a tamper-evident log you can replay.',
    proof: '10 governed stages. Replay any run, step by step.',
  },
  {
    id: 'prove',
    name: 'PROVE',
    title: 'Every decision carries its reason.',
    body: 'The policy clause that applied, the evidence used, and the policy version in force — pinned to the decision so the reason cannot quietly change later.',
    proof: 'Policy version pinned to each decision.',
  },
  {
    id: 'stop',
    name: 'STOP',
    title: 'Suspicious actions never reach your systems.',
    body: 'If an action breaks policy or looks wrong, it is blocked before execution. High-risk actions wait for a person. Untrusted text can inform the model, never grant authority.',
    proof: 'Bank API not called when policy fails.',
  },
] as const;

export const problemStories = [
  {
    title: 'A refund talked into the wrong account',
    body: 'An agent told to “refund the customer” is steered by a line of text in a borrower email into paying a different account.',
  },
  {
    title: 'A collections nudge after hours',
    body: 'A collections agent keeps messaging a borrower at 21:40 because nobody told it the contact hours.',
  },
  {
    title: 'An incident with no trail',
    body: 'Something goes wrong, and nobody can say which step the agent took, on whose authority, or under which policy.',
  },
] as const;

export const howSteps = [
  'The agent proposes an action.',
  'FINURA reads the action against your policy.',
  'It decides: allow, pause for a person, or stop.',
  'A person approves or rejects what was paused.',
  'Only an allowed action reaches your systems.',
  'Every step is in the log, and you can replay it later.',
] as const;

export const governedStages = [
  'Perceive',
  'Interpret',
  'Contextualize',
  'Plan',
  'Reason',
  'Validate',
  'Execute',
  'Observe',
  'Reflect',
  'Learn',
] as const;

export const proofNumbers = [
  {
    label: 'Governed stages',
    value: '10',
    note: 'Perceive through Learn, with the Critic watching each.',
  },
  {
    label: 'Automated tests',
    value: '2,300+',
    note: 'Already on the product surface.',
  },
  {
    label: 'Adversarial tests',
    value: '20 across 10 classes',
    note: 'Attack-class table being prepared for publication.',
  },
  {
    label: 'Governed vs ungoverned bench',
    value: 'Being measured',
    note: 'Unsafe actions executed, blocked, paused; audit completeness; replay.',
  },
] as const;

export const pilotCategories = [
  {
    name: 'Private banks',
    workflow: 'Collections-contact, dispute and refund agents, fraud-ops triage.',
  },
  {
    name: 'Small finance banks',
    workflow: 'Collections, refund/payout, branch-ops assistants.',
  },
  {
    name: 'NBFCs and HFCs',
    workflow:
      'Collections under Jan 2027 recovery-conduct rules; disbursal/refund under Digital Lending Directions.',
  },
  {
    name: 'Fintech lenders and LSPs',
    workflow: 'Onboarding, KFS delivery, servicing and recovery agents.',
  },
  {
    name: 'Account Aggregator ecosystem',
    workflow: 'Agents that fetch and act on AA data; consent-artefact logging.',
  },
] as const;

/** Expand acronyms once on first use. */
export const glossary = {
  NBFC: 'Non-Banking Financial Company',
  SFB: 'Small Finance Bank',
  LSP: 'Lending Service Provider',
  AA: 'Account Aggregator',
} as const;
