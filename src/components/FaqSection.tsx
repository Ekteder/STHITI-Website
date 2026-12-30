import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/sthitiData';
import type { AppRoute } from '@/components/Header';

interface FaqSectionProps {
  onNavigate: (route: AppRoute) => void;
}

export function FaqSection({ onNavigate }: FaqSectionProps) {
  const detailsRefs = useRef<(HTMLDetailsElement | null)[]>([]);
  const [allExpanded, setAllExpanded] = useState(false);

  const syncExpandedState = () => {
    const items = detailsRefs.current.filter(
      (el): el is HTMLDetailsElement => el !== null,
    );
    setAllExpanded(items.length > 0 && items.every((el) => el.open));
  };

  const handleToggleAll = () => {
    const nextOpen = !allExpanded;
    for (const el of detailsRefs.current) {
      if (el) el.open = nextOpen;
    }
    setAllExpanded(nextOpen);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 sm:px-6 lg:px-8 lg:pt-24"
    >
      <div
        data-reveal
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="text-3xl font-semibold tracking-[-0.025em] text-(--ink-primary) sm:text-4xl"
          >
            Common questions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-(--ink-secondary)">
            Straight answers about offline storage, FX rates, backups, app lock,
            and data removal.
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleAll}
          aria-expanded={allExpanded}
          className="inline-flex min-h-[44px] w-fit shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--control-border) bg-(--bg-surface) px-4 text-xs font-medium text-(--ink-primary) transition-colors hover:border-(--ink-primary) hover:bg-(--bg-elevated) active:scale-[0.98]"
        >
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      <div
        data-reveal
        style={{ '--reveal-delay': '70ms' } as React.CSSProperties}
        className="mt-10 divide-y divide-(--hairline) overflow-hidden rounded-2xl border border-(--hairline) bg-(--bg-surface)"
      >
        {FAQ_ITEMS.map((item, idx) => (
          <details
            key={item.id}
            ref={(el) => {
              detailsRefs.current[idx] = el;
            }}
            onToggle={syncExpandedState}
            className="faq-item group"
          >
            <summary className="faq-summary flex min-h-[60px] cursor-pointer items-center gap-3 px-5 py-4 text-left text-[15px] font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-elevated)/60 sm:px-6 sm:text-base">
              <ChevronDown
                className="faq-chevron h-4 w-4 shrink-0 text-(--ink-secondary)"
                aria-hidden="true"
              />
              <span>{item.question}</span>
            </summary>
            <div className="px-5 pb-5 pl-12 text-sm leading-relaxed text-(--ink-secondary) sm:px-6 sm:pb-6 sm:pl-13 sm:text-[15px]">
              <p className="max-w-3xl">{item.answer}</p>
              {item.linkRoute && item.linkLabel && (
                <p className="mt-3">
                  <a
                    href={item.linkRoute}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.linkRoute!);
                    }}
                    className="inline-flex min-h-[36px] items-center font-medium text-(--accent-income) underline underline-offset-4 transition-opacity hover:opacity-80"
                  >
                    {item.linkLabel}
                  </a>
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
