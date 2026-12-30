import { ArrowUpRight, Images } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import type { AppRoute } from '@/components/Header';

interface DownloadBannerProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function DownloadBanner({ onNavigate }: DownloadBannerProps) {
  const handleBrowseScreenshots = () => {
    onNavigate('/', '#screenshots');
  };

  return (
    <section
      aria-labelledby="download-banner-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div
        data-reveal
        className="obsidian-glass grid grid-cols-1 items-center gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
      >
        <div className="lg:col-span-6">
          <p className="font-mono text-xs text-(--ink-secondary)">
            {siteConfig.packageId} · v{siteConfig.appVersion}
          </p>
          <h2
            id="download-banner-heading"
            className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-(--ink-primary) sm:text-4xl"
          >
            Private offline money ledger for Android
          </h2>
          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-(--ink-secondary) sm:text-base">
            Install {siteConfig.appName} ({siteConfig.packageId}) on Android 8.0
            or newer with local Room SQLite storage, biometric lock, and full
            JSON or CSV export.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={siteConfig.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-(--accent) px-6 text-sm font-semibold text-(--on-primary) transition-opacity hover:opacity-90 active:scale-[0.98]"
            >
              <span>Get Sthiti on Google Play</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleBrowseScreenshots}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-(--control-border) bg-(--bg-surface) px-5 text-sm font-medium text-(--ink-primary) transition-colors hover:border-(--ink-primary) hover:bg-(--bg-elevated) active:scale-[0.98]"
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              <span>Browse screenshots</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-(--hairline) bg-[#070709]">
            <img
              src="/images/feature-graphic-1024x500.png"
              width={1024}
              height={500}
              loading="lazy"
              decoding="async"
              alt="Sthiti feature graphic showing the matte obsidian wallet with emerald card beside the STHITI · স্থিতি wordmark"
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
