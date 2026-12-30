import { Check, Copy, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { useClipboard } from '@/hooks/useClipboard';
import type { AppRoute } from '@/components/Header';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { copiedKey, copy } = useClipboard();
  const isCopied = copiedKey === 'package-id';

  const handleRoute = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string,
  ) => {
    event.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="border-t border-(--hairline) bg-(--bg-canvas)">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.04em] text-(--ink-primary)">
              <img
                src="/images/app-logo.png"
                width={24}
                height={24}
                alt=""
                className="h-6 w-6 rounded-[6px] border border-(--hairline)"
              />
              <span>
                {siteConfig.brandLatin} ·{' '}
                <span className="font-bengali">{siteConfig.brandBengali}</span>
              </span>
            </div>
            <p className="mt-2 text-sm text-(--ink-secondary)">
              {siteConfig.tagline} by {siteConfig.developerName}
            </p>
          </div>

          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
          >
            <a
              href={siteConfig.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 text-(--ink-secondary) transition-colors hover:text-(--ink-primary)"
            >
              <span>Google Play</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="/#faq"
              onClick={(e) => handleRoute(e, '/', '#faq')}
              className="inline-flex min-h-[44px] items-center text-(--ink-secondary) transition-colors hover:text-(--ink-primary)"
            >
              FAQ
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleRoute(e, '/privacy')}
              className="inline-flex min-h-[44px] items-center text-(--ink-secondary) transition-colors hover:text-(--ink-primary)"
            >
              Privacy Policy
            </a>
            <a
              href="/delete-account"
              onClick={(e) => handleRoute(e, '/delete-account')}
              className="inline-flex min-h-[44px] items-center text-(--ink-secondary) transition-colors hover:text-(--ink-primary)"
            >
              Delete Account
            </a>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="inline-flex min-h-[44px] items-center text-(--ink-secondary) transition-colors hover:text-(--ink-primary)"
            >
              {siteConfig.supportEmail}
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-(--hairline) pt-6 text-xs text-(--ink-secondary) sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-(--ink-primary)">
              {siteConfig.packageId}
            </span>
            <button
              type="button"
              onClick={() => void copy(siteConfig.packageId, 'package-id')}
              aria-label="Copy Android package ID"
              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-md border border-(--hairline) bg-(--bg-surface) px-2 py-1 text-[11px] font-medium text-(--ink-primary) transition-colors hover:border-(--control-border) hover:bg-(--bg-elevated)"
            >
              {isCopied ? (
                <>
                  <Check className="h-3 w-3 text-(--accent-income)" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy ID</span>
                </>
              )}
            </button>
            <span aria-hidden="true">|</span>
            <span>{siteConfig.minAndroidVersion}</span>
            <span aria-hidden="true">|</span>
            <span>v{siteConfig.appVersion}</span>
            <span role="status" aria-live="polite" className="sr-only">
              {isCopied ? `Copied ${siteConfig.packageId} to clipboard.` : ''}
            </span>
          </div>

          <span>Updated {siteConfig.privacyPolicyUpdated}</span>
        </div>
      </div>
    </footer>
  );
}
