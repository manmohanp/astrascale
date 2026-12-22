// Facts about the site that more than one page needs. Change them here and every page follows.
export const site = {
  name: 'AstraScale.ai',
  email: 'contact@astrascale.ai',
  // Shown when a page does not set its own share image.
  defaultShareImage: '/og/home.png',
} as const;

export type PageKey = 'home' | 'industries' | 'about';

// The main menu, in order. Add a page here and it appears in the top bar and the footer.
export const mainMenu: { key: PageKey; label: string; href: string }[] = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'industries', label: 'Industries', href: '/industries' },
  { key: 'about', label: 'About us', href: '/about' },
];

// Extra links shown only in the footer, after the main menu.
export const footerLinks: { label: string; href: string }[] = [
  { label: 'Careers', href: '/about#careers' },
  { label: 'Contact us', href: '#contact' },
];
