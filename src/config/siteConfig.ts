const normalizeHttpsUrl = (
  value: string | undefined,
  fallback: string,
): string => {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return fallback;
    }
    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return fallback;
  }
};

const normalizeEmail = (
  value: string | undefined,
  fallback: string,
): string => {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  if (!/^[^\s@<>?&#]+@[^\s@<>?&#]+\.[^\s@<>?&#]+$/.test(trimmed)) return fallback;
  return trimmed;
};

export interface SiteConfig {
  readonly appName: string;
  readonly brandLatin: string;
  readonly brandBengali: string;
  readonly brandLockup: string;
  readonly tagline: string;
  readonly developerName: string;
  readonly packageId: string;
  readonly appVersion: string;
  readonly minAndroidVersion: string;
  readonly supportEmail: string;
  readonly siteUrl: string;
  readonly playStoreUrl: string;
  readonly privacyPolicyUpdated: string;
  readonly googlePrivacyUrl: string;
}

export const siteConfig: SiteConfig = {
  appName: 'Sthiti',
  brandLatin: 'STHITI',
  brandBengali: 'স্থিতি',
  brandLockup: 'STHITI · স্থিতি',
  tagline: 'Private offline money ledger',
  developerName: 'Ekteder',
  packageId: 'com.tapstudio.sthiti',
  appVersion: '1.0.0',
  minAndroidVersion: 'Android 8.0+ (API 26-36)',
  supportEmail: normalizeEmail(
    import.meta.env.VITE_SUPPORT_EMAIL,
    'iktidarsanglap01@gmail.com',
  ),
  siteUrl: normalizeHttpsUrl(
    import.meta.env.VITE_SITE_URL,
    'https://sthiti-app.vercel.app',
  ),
  playStoreUrl: normalizeHttpsUrl(
    import.meta.env.VITE_PLAY_STORE_URL,
    'https://play.google.com/store/apps/details?id=com.tapstudio.sthiti',
  ),
  privacyPolicyUpdated: 'December 2026',
  googlePrivacyUrl: 'https://policies.google.com/privacy',
};
