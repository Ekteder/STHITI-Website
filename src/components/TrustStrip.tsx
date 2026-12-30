import { ArrowRight } from 'lucide-react';
import { TRUST_ITEMS } from '@/data/sthitiData';
import type { AppRoute } from '@/components/Header';

interface TrustStripProps {
  onNavigate: (route: AppRoute) => void;
}

export function TrustStrip({ onNavigate }: TrustStripProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section
      id="privacy-summary"
      aria-labelledby="trust-heading"
      className="border-y border-(--hairline) bg-(--bg-surface)/60"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          data-reveal
        >
          <div className="max-w-2xl">
            <h2
              id="trust-heading"
              className="text-3xl font-semibold tracking-[-0.025em] text-(--ink-primary) sm:text-4xl"
            >
              Your records stay on your device by default
            </h2>
            <p className="mt-3 text-base leading-relaxed text-(--ink-secondary)">
              Cloud backup stays off until you sign in with Google. Sthiti v1.0
              runs with no ads, no third-party analytics, and no data selling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-(--control-border) bg-(--bg-elevated) px-5 text-sm font-medium text-(--ink-primary) transition-colors hover:border-(--ink-primary) active:scale-[0.98]"
            >
              <span>Read privacy policy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/delete-account"
              onClick={(e) => handleLink(e, '/delete-account')}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-medium text-(--accent-income) underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              <span>Delete account instructions</span>
            </a>
          </div>
        </div>

        <dl
          data-reveal
          style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
          className="mt-12 grid grid-cols-1 divide-y divide-(--hairline) overflow-hidden rounded-2xl border border-(--hairline) bg-(--bg-canvas) md:grid-cols-2 md:divide-y-0"
        >
          {TRUST_ITEMS.map((item, idx) => (
            <div
              key={item.term}
              className={[
                'p-6 sm:p-7',
                idx < 2 ? 'md:border-b md:border-(--hairline)' : '',
                idx % 2 === 0 ? 'md:border-r md:border-(--hairline)' : '',
              ].join(' ')}
            >
              <dt className="text-sm font-semibold tracking-[-0.01em] text-(--ink-primary)">
                {item.term}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-(--ink-secondary)">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
