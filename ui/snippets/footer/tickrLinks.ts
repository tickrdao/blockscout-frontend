import type { IconName } from 'ui/shared/IconSvg';

interface FooterLink {
  readonly text: string;
  readonly url: string;
}

interface FooterSocialLink extends FooterLink {
  readonly icon: IconName;
}

// Real URLs, taken from tickr-landing-page (src/lib/social.ts, site metadata) and the docs repo.
export const TICKR_SITE_URL = 'https://tickr.co';
const TICKR_DOCS_URL = 'https://docs.tickr.co';
const TICKR_X_URL = 'https://x.com/Tickr_co';
const TICKR_TELEGRAM_URL = 'https://t.me/tickr_co';

// PLACEHOLDERS: no published Tickr page or account exists for these yet (the landing page footer
// links its legal items to "#"). Replace before release.
const PLACEHOLDER_LEGAL_INFO_URL = 'https://tickr.co/legal';
const PLACEHOLDER_SECURITY_URL = 'https://tickr.co/security';
const PLACEHOLDER_TRUST_CENTER_URL = 'https://tickr.co/trust';
const PLACEHOLDER_TERMS_URL = 'https://tickr.co/terms';
const PLACEHOLDER_PRIVACY_URL = 'https://tickr.co/privacy';
const PLACEHOLDER_LINKEDIN_URL = 'https://www.linkedin.com/company/tickr';
const PLACEHOLDER_DISCORD_URL = 'https://discord.gg/tickr';

export const TICKR_COMPANY_LINKS: ReadonlyArray<FooterLink> = [
  { text: 'About Tickr', url: TICKR_SITE_URL },
  { text: 'Documentation', url: TICKR_DOCS_URL },
  { text: 'Legal Info', url: PLACEHOLDER_LEGAL_INFO_URL },
  { text: 'Security', url: PLACEHOLDER_SECURITY_URL },
  { text: 'Trust Center', url: PLACEHOLDER_TRUST_CENTER_URL },
];

export const TICKR_SOCIAL_LINKS: ReadonlyArray<FooterSocialLink> = [
  { text: 'X (Twitter)', url: TICKR_X_URL, icon: 'social/twitter' },
  { text: 'LinkedIn', url: PLACEHOLDER_LINKEDIN_URL, icon: 'social/linkedin_filled' },
  { text: 'Discord', url: PLACEHOLDER_DISCORD_URL, icon: 'social/discord' },
  { text: 'Telegram', url: TICKR_TELEGRAM_URL, icon: 'social/telegram_filled' },
];

export const TICKR_LEGAL_LINKS: ReadonlyArray<FooterLink> = [
  { text: 'Terms of Service', url: PLACEHOLDER_TERMS_URL },
  { text: 'Privacy Policy', url: PLACEHOLDER_PRIVACY_URL },
];
