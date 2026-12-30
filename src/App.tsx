import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { useRevealObserver } from '@/hooks/useRevealObserver';
import { Header, type AppRoute, type ThemeMode } from '@/components/Header';
import { InteractivePhonePreview } from '@/components/InteractivePhonePreview';
import { FeatureArchitecture } from '@/components/FeatureArchitecture';
import { ScreenshotsGallery } from '@/components/ScreenshotsGallery';
import { TrustStrip } from '@/components/TrustStrip';
import { FaqSection } from '@/components/FaqSection';
import { DownloadBanner } from '@/components/DownloadBanner';
import { Footer } from '@/components/Footer';
import { PrivacyPolicyView } from '@/components/PrivacyPolicyView';
import { AccountDeletionView } from '@/components/AccountDeletionView';

const THEME_STORAGE_KEY = 'sthiti-theme';

function resolveInitialRoute(): AppRoute {
  const params = new URLSearchParams(window.location.search);
  const legacyPage = params.get('page');
  if (legacyPage === 'privacy') {
    window.history.replaceState(null, '', '/privacy');
    return '/privacy';
  }
  if (legacyPage === 'delete-account') {
    window.history.replaceState(null, '', '/delete-account');
    return '/delete-account';
  }

  const normalized = window.location.pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/privacy') return '/privacy';
  if (normalized === '/delete-account') return '/delete-account';
  return '/';
}

function getInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore storage access errors in private browsing modes
  }
  return 'dark';
}

function applyThemeToDocument(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (schemeMeta) {
    schemeMeta.setAttribute(
      'content',
      theme === 'light' ? 'light dark' : 'dark light',
    );
  }
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute(
      'content',
      theme === 'light' ? '#F7F7F5' : '#070709',
    );
  }
}

function updateSeoForRoute(route: AppRoute) {
  let title = 'Sthiti · স্থিতি | Private offline money ledger for Android';
  let description =
    'Track daily expenses, Sat-Fri budgets, and ten currencies offline on Android. Room SQLite storage, biometric lock, and optional encrypted Google cloud backups.';
  let canonical = `${siteConfig.siteUrl}/`;

  if (route === '/privacy') {
    title = 'Privacy Policy | Sthiti';
    description =
      'How Sthiti (com.tapstudio.sthiti) handles local ledger storage, permissions, biometric lock, and optional encrypted cloud backups in asia-south1.';
    canonical = `${siteConfig.siteUrl}/privacy`;
  } else if (route === '/delete-account') {
    title = 'Delete Account & Cloud Data | Sthiti';
    description =
      'Step-by-step instructions to permanently delete your Sthiti Firebase account, cloud backup snapshots, and on-device ledger data.';
    canonical = `${siteConfig.siteUrl}/delete-account`;
  }

  document.title = title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', description);
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) canonicalLink.setAttribute('href', canonical);
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveInitialRoute());
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  useRevealObserver(route);

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (
        event.key === THEME_STORAGE_KEY &&
        (event.newValue === 'light' || event.newValue === 'dark')
      ) {
        setTheme(event.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    updateSeoForRoute(route);
  }, [route]);

  useEffect(() => {
    const onLocationChange = () => {
      setRoute(resolveInitialRoute());
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  const handleNavigate = useCallback((target: AppRoute, hash?: string) => {
    if (window.location.pathname !== target) {
      window.history.pushState(null, '', target + (hash ?? ''));
      setRoute(target);
    } else if (hash) {
      window.history.replaceState(null, '', target + hash);
    }

    if (hash) {
      const id = hash.replace(/^#/, '');
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const scrollToPreview = () => {
    document
      .getElementById('phone-preview')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="relative min-h-svh bg-(--bg-canvas) text-(--ink-primary)">
      <div className="grain-overlay" aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header
        currentRoute={route}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {route === '/' && (
          <>
            {/* Asymmetric Hero Stage */}
            <section className="relative overflow-x-clip overflow-y-hidden border-b border-(--hairline)">
              {/* Edge-blended obsidian halo artwork (fades to 0 in Paper Light) */}
              <div className="hero-halo-media animate-halo-settle" aria-hidden="true">
                <img
                  src="/images/splash-obsidian-halo.webp"
                  width={756}
                  height={1344}
                  alt=""
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_38%]"
                />
              </div>
              <div
                className="hero-halo-scrim pointer-events-none absolute inset-0 z-[1]"
                aria-hidden="true"
              />

              {/* Paper Light subtle concentric hairline rings behind phone */}
              <div
                className="hero-light-rings pointer-events-none absolute right-[8%] top-1/2 z-[1] hidden h-[540px] w-[540px] -translate-y-1/2 items-center justify-center lg:flex"
                aria-hidden="true"
              >
                <div className="absolute h-[540px] w-[540px] rounded-full border border-[#DADAD6]" />
                <div className="absolute h-[410px] w-[410px] rounded-full border border-[#DADAD6]" />
                <div className="absolute h-[280px] w-[280px] rounded-full border border-[#DADAD6]" />
              </div>

              <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 pb-20 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-14">
                <div className="lg:col-span-7">
                  <div
                    style={{ '--delay': '60ms' } as React.CSSProperties}
                    className="animate-fade-rise inline-flex items-center gap-2 rounded-full border border-(--hairline) bg-(--bg-surface)/85 px-3.5 py-1.5 text-xs font-medium text-(--ink-secondary)"
                  >
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-(--accent-income)"
                      aria-hidden="true"
                    />
                    <span>Android 8.0+ | v{siteConfig.appVersion}</span>
                  </div>

                  <h1
                    style={{ '--delay': '140ms' } as React.CSSProperties}
                    className="animate-blur-rise mt-6 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-(--ink-primary) sm:text-5xl lg:text-[56px]"
                  >
                    Your money ledger, stored on your phone.
                  </h1>

                  <p
                    style={{ '--delay': '260ms' } as React.CSSProperties}
                    className="animate-fade-rise mt-5 max-w-xl text-base leading-relaxed text-(--ink-secondary) sm:text-lg"
                  >
                    Log daily expenses, set Sat-Fri budgets, and track ten
                    currencies offline. Optional Google cloud backups save
                    encrypted JSON snapshots under your own account.
                  </p>

                  <div
                    style={{ '--delay': '360ms' } as React.CSSProperties}
                    className="animate-fade-rise mt-8 flex flex-wrap items-center gap-3.5"
                  >
                    <a
                      href={siteConfig.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-(--accent) px-6 text-sm font-semibold text-(--on-primary) transition-opacity hover:opacity-90 active:scale-[0.98]"
                    >
                      Get Sthiti on Google Play
                    </a>
                    <button
                      type="button"
                      onClick={scrollToPreview}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-(--control-border) bg-(--bg-surface)/85 px-6 text-sm font-medium text-(--ink-primary) transition-colors hover:border-(--ink-primary) hover:bg-(--bg-elevated) active:scale-[0.98]"
                    >
                      <span>Preview the app</span>
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <ul
                    style={{ '--delay': '460ms' } as React.CSSProperties}
                    className="animate-fade-rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-(--ink-secondary)"
                  >
                    <li className="inline-flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-(--accent-income)"
                        aria-hidden="true"
                      />
                      No ads in v1.0
                    </li>
                    <li className="inline-flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-(--accent-income)"
                        aria-hidden="true"
                      />
                      No analytics SDKs
                    </li>
                    <li className="inline-flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-(--accent-income)"
                        aria-hidden="true"
                      />
                      JSON &amp; CSV export
                    </li>
                  </ul>
                </div>

                <div
                  style={{ '--delay': '280ms' } as React.CSSProperties}
                  className="animate-fade-rise lg:col-span-5"
                >
                  <InteractivePhonePreview pageTheme={theme} />
                </div>
              </div>
            </section>

            <FeatureArchitecture />
            <ScreenshotsGallery pageTheme={theme} />
            <TrustStrip onNavigate={handleNavigate} />
            <FaqSection onNavigate={handleNavigate} />
            <DownloadBanner onNavigate={handleNavigate} />
          </>
        )}

        {route === '/privacy' && (
          <PrivacyPolicyView onNavigate={handleNavigate} />
        )}

        {route === '/delete-account' && (
          <AccountDeletionView onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
