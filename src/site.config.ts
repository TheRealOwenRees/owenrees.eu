export const SITE = {
  name: 'Owen Rees',
  brandName: '~/owenrees.eu',
  role: 'Product design & frontend engineering',
  email: 'owen@owenrees.eu',
  tagline: 'Web application engineering & accessibility auditing.',
  description:
    'Portfolio of Owen Rees — web application engineering, with an emphasis on speed, accessibilty, and the details most people skip.',
  status: 'Accepting new clients for',
  social: [
    { label: 'GitHub', href: 'https://github.com/therealowenrees' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/therealowenrees' }
  ],
  locale: 'en',
} as const;

export const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
] as const;
