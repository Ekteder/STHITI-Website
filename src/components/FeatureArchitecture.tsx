import {
  Calculator,
  Database,
  Globe2,
  PieChart,
  ShieldCheck,
} from 'lucide-react';
import { FEATURE_CARDS, type FeatureCardItem } from '@/data/sthitiData';

function FeatureMicroDiagram({ card }: { card: FeatureCardItem }) {
  if (card.id === 'local-sqlite') {
    return (
      <div
        className="mt-6 grid grid-cols-1 gap-2 rounded-xl border border-(--hairline) bg-(--bg-elevated)/60 p-3.5 sm:grid-cols-3"
        aria-hidden="true"
      >
        {card.labels.map((label, idx) => (
          <div
            key={label}
            className="flex items-center gap-2 rounded-lg border border-(--hairline) bg-(--bg-surface) px-3 py-2 text-xs font-medium text-(--ink-primary)"
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{
                backgroundColor:
                  idx === 0
                    ? 'var(--accent-income)'
                    : idx === 1
                      ? 'var(--accent-transfer)'
                      : 'var(--ink-secondary)',
              }}
            />
            <span className="truncate font-mono text-[11px]">{label}</span>
          </div>
        ))}
      </div>
    );
  }

  if (card.id === 'quick-entry') {
    return (
      <div
        className="mt-6 rounded-xl border border-(--hairline) bg-(--bg-elevated)/60 p-3.5"
        aria-hidden="true"
      >
        <div className="flex items-baseline justify-between gap-2 border-b border-(--hairline) pb-2.5">
          <span className="tabular-nums font-mono text-xs text-(--ink-secondary)">
            {card.labels[0]}
          </span>
          <span className="tabular-nums text-lg font-semibold text-(--accent-income)">
            {card.labels[1]}
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {card.labels.slice(2).map((tpl) => (
            <span
              key={tpl}
              className="tabular-nums rounded-full border border-(--hairline) bg-(--bg-surface) px-2.5 py-1 text-[11px] font-medium text-(--ink-primary)"
            >
              {tpl}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (card.id === 'layered-budgets') {
    const widths = ['66%', '76%', '37%'];
    const colors = [
      'var(--accent-transfer)',
      'var(--accent-warning)',
      'var(--accent-income)',
    ];
    return (
      <div
        className="mt-6 space-y-2.5 rounded-xl border border-(--hairline) bg-(--bg-elevated)/60 p-3.5"
        aria-hidden="true"
      >
        {card.labels.map((label, idx) => (
          <div key={label} className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-(--ink-primary)">{label}</span>
              <span className="tabular-nums text-(--ink-secondary)">
                {widths[idx]}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-(--bg-surface)">
              <div
                className="h-full rounded-full"
                style={{ width: widths[idx], backgroundColor: colors[idx] }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (card.id === 'ten-currencies') {
    return (
      <div
        className="mt-6 flex flex-wrap gap-1.5 rounded-xl border border-(--hairline) bg-(--bg-elevated)/60 p-3.5"
        aria-hidden="true"
      >
        {card.labels.map((code, idx) => (
          <span
            key={code}
            className={[
              'rounded-md border px-2 py-1 font-mono text-[11px] font-medium',
              idx === 0
                ? 'border-(--accent)/50 bg-(--bg-surface) text-(--accent-income)'
                : 'border-(--hairline) bg-(--bg-surface) text-(--ink-secondary)',
            ].join(' ')}
          >
            {code}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="mt-6 flex flex-wrap gap-1.5 rounded-xl border border-(--hairline) bg-(--bg-elevated)/60 p-3.5"
      aria-hidden="true"
    >
      {card.labels.map((badge) => (
        <span
          key={badge}
          className="rounded-md border border-(--hairline) bg-(--bg-surface) px-2.5 py-1 font-mono text-[11px] font-medium text-(--ink-primary)"
        >
          {badge}
        </span>
      ))}
    </div>
  );
}

function getCardIcon(id: string) {
  switch (id) {
    case 'local-sqlite':
      return Database;
    case 'quick-entry':
      return Calculator;
    case 'layered-budgets':
      return PieChart;
    case 'ten-currencies':
      return Globe2;
    default:
      return ShieldCheck;
  }
}

export function FeatureArchitecture() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="max-w-2xl" data-reveal>
        <h2
          id="features-heading"
          className="text-3xl font-semibold tracking-[-0.025em] text-(--ink-primary) sm:text-4xl"
        >
          Built for daily entries offline
        </h2>
        <p className="mt-3 text-base leading-relaxed text-(--ink-secondary) sm:text-lg">
          Sthiti runs on Android 8.0 through 16 (API 26-36) with local storage as
          the default.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
        {FEATURE_CARDS.map((card, idx) => {
          const Icon = getCardIcon(card.id);
          return (
            <article
              key={card.id}
              data-reveal
              style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
              className={[
                'obsidian-glass flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-(--control-border)',
                card.spanClass,
              ].join(' ')}
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--hairline) bg-(--bg-elevated) text-(--accent-income)">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.015em] text-(--ink-primary)">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-(--ink-secondary) sm:text-[15px]">
                  {card.body}
                </p>
              </div>
              <FeatureMicroDiagram card={card} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
