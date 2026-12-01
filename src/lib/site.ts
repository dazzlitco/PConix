/** Site-wide settings. */
export const SITE = {
  name: 'PConix',
  url: 'https://pconix.com',
  tagline: 'Free PC tools built on cited data.',
  author: { id: 'anjam-javed', name: 'Anjam Javed', url: '/author/anjam-javed/', sameAs: ['https://www.linkedin.com/in/anjamjaved/'] },
  /**
   * Pre-launch guard: while true, every page gets <meta name="robots" content="noindex">.
   * Set to false in the launch session (Prompt 9) once the site replaces the old WordPress site.
   */
  noindex: false,
  amazonDisclosure: 'As an Amazon Associate I earn from qualifying purchases.',
} as const;

export type NavItem = { label: string; href: string };

export const MAIN_NAV: NavItem[] = [
  { label: 'Tools', href: '/tools/' },
  { label: 'Mini PC & Homelab', href: '/mini-pc/' },
  { label: 'Local AI', href: '/local-ai/' },
  { label: 'Data', href: '/data/' },
];

export const FOOTER_NAV: { title: string; links: NavItem[] }[] = [
  {
    title: 'Tools',
    links: [
      { label: 'Sensitivity converter', href: '/tools/sens-converter/' },
      { label: 'Bottleneck calculator', href: '/tools/bottleneck-calculator/' },
      { label: 'FPS calculator', href: '/tools/fps-calculator/' },
      { label: 'PSU tier list', href: '/data/psu-tier-list/' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'Mini PC & Homelab', href: '/mini-pc/' },
      { label: 'Local AI', href: '/local-ai/' },
      { label: 'Open data', href: '/data/' },
    ],
  },
  {
    title: 'Site',
    links: [
      { label: 'About', href: '/about/' },
      { label: 'Methodology', href: '/methodology/' },
      { label: 'Author', href: '/author/anjam-javed/' },
      { label: 'Affiliate disclosure', href: '/affiliate-disclosure/' },
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
];

export type Crumb = { label: string; href?: string };

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
