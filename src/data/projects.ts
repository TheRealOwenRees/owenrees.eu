// Placeholder case studies — replace these with real projects.
// `href` points at the work index until individual case studies exist.

export interface Project {
  title: string;
  client: string;
  summary: string;
  outcomes: string[];
  year: number;
  tags: string[];
  href: string;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    title: 'Meridian',
    client: 'SaaS',
    summary:
      'A booking platform rebuilt around real-time availability, replacing a checkout nobody trusted with a flow that holds up under load.',
    outcomes: ['−32% abandoned checkouts', 'LCP 3.1s → 0.9s'],
    year: 2025,
    tags: ['Product design', 'Astro', 'TypeScript'],
    href: '/work',
    featured: true,
  },
  {
    title: 'Harbour',
    client: 'Insurance',
    summary:
      'An accessibility overhaul across a sixty-screen insurance portal — audit, prioritisation, and remediation alongside the in-house team.',
    outcomes: ['WCAG 2.2 AA', '60 screens remediated'],
    year: 2024,
    tags: ['Accessibility', 'Audit'],
    href: '/work',
    featured: true,
  },
  {
    title: 'Fieldnote',
    client: 'Product team',
    summary:
      'A design system and component library that gave a distributed product team one frontend language and a shorter path from design to ship.',
    outcomes: ['42 components', 'One frontend language'],
    year: 2024,
    tags: ['Design system', 'Documentation'],
    href: '/work',
    featured: true,
  },
];
