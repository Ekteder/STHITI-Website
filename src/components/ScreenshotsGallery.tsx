import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { APP_SCREENSHOTS, type AppScreenshotItem } from '@/data/sthitiData';
import type { ThemeMode } from '@/components/Header';

interface ScreenshotsGalleryProps {
  pageTheme: ThemeMode;
}

const DARK_SHOTS = APP_SCREENSHOTS.filter((s) => s.theme === 'dark');
const LIGHT_SHOTS = APP_SCREENSHOTS.filter((s) => s.theme === 'light');

export function ScreenshotsGallery({ pageTheme }: ScreenshotsGalleryProps) {
  const [filterTheme, setFilterTheme] = useState<ThemeMode>(pageTheme);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setFilterTheme(pageTheme);
    setSelectedIndex(null);
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [pageTheme]);

  const activeShots: readonly AppScreenshotItem[] =
    filterTheme === 'dark' ? DARK_SHOTS : LIGHT_SHOTS;

  const activeShot =
    selectedIndex !== null ? activeShots[selectedIndex] ?? null : null;

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedIndex(index);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
        closeButtonRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setSelectedIndex(null);
      const trigger = lastTriggerRef.current;
      if (trigger) {
        window.requestAnimationFrame(() => trigger.focus());
      }
    };

    // Safari fallback when native closedby attribute is unavailable
    const handlePointerDown = (event: PointerEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (!dialog.open) return;
      const rect = dialog.getBoundingClientRect();
      const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (clickedOutside) {
        dialog.close();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  const showPrevious = () => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + activeShots.length) % activeShots.length;
    });
  };

  const showNext = () => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % activeShots.length;
    });
  };

  const handleDialogKeyDown = (
    event: React.KeyboardEvent<HTMLDialogElement>,
  ) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
    }
  };

  const handleFilterChange = (nextTheme: ThemeMode) => {
    setFilterTheme(nextTheme);
    setSelectedIndex(null);
  };

  const closedByProp = { closedby: 'any' } as Record<string, string>;

  return (
    <section
      id="screenshots"
      aria-labelledby="screenshots-heading"
      className="mx-auto max-w-6xl scroll-mt-20 overflow-x-clip px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div
        className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        data-reveal
      >
        <div className="max-w-xl">
          <h2
            id="screenshots-heading"
            className="text-3xl font-semibold tracking-[-0.025em] text-(--ink-primary) sm:text-4xl"
          >
            Captured on Android
          </h2>
          <p className="mt-3 text-base leading-relaxed text-(--ink-secondary)">
            Real screens from Sthiti running on Android in both Obsidian Dark
            and Paper Light.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter screenshots by theme"
          className="inline-flex w-fit items-center rounded-full border border-(--control-border) bg-(--bg-surface) p-1"
        >
          <button
            type="button"
            aria-pressed={filterTheme === 'dark'}
            onClick={() => handleFilterChange('dark')}
            className={[
              'min-h-[40px] cursor-pointer whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-colors',
              filterTheme === 'dark'
                ? 'bg-(--accent) text-(--on-primary)'
                : 'text-(--ink-secondary) hover:text-(--ink-primary)',
            ].join(' ')}
          >
            Obsidian Dark ({DARK_SHOTS.length})
          </button>
          <button
            type="button"
            aria-pressed={filterTheme === 'light'}
            onClick={() => handleFilterChange('light')}
            className={[
              'min-h-[40px] cursor-pointer whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-colors',
              filterTheme === 'light'
                ? 'bg-(--accent) text-(--on-primary)'
                : 'text-(--ink-secondary) hover:text-(--ink-primary)',
            ].join(' ')}
          >
            Paper Light ({LIGHT_SHOTS.length})
          </button>
        </div>
      </div>

      {/* Horizontal snap rail on mobile (<640px), responsive grid on sm+ */}
      <div
        className="screenshots-rail -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4"
        data-reveal
        style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
      >
        {activeShots.map((shot, index) => (
          <button
            key={shot.slug}
            type="button"
            onClick={(e) => openLightbox(index, e.currentTarget)}
            aria-label={`View screenshot ${shot.id}: ${shot.caption}`}
            className="group w-[72vw] max-w-[268px] shrink-0 snap-center cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--focus-ring) sm:w-auto sm:max-w-none sm:shrink"
          >
            <div className="overflow-hidden rounded-[28px] border border-(--hairline) bg-(--bg-surface) p-2 transition-[border-color,transform] duration-200 group-hover:border-(--control-border) group-active:scale-[0.99]">
              <div className="aspect-[1080/2256] overflow-hidden rounded-[20px] border border-(--hairline) bg-(--bg-canvas)">
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`/images/screenshots/${shot.slug}-540w.webp 540w, /images/screenshots/${shot.slug}.webp 1080w`}
                    sizes="(max-width: 640px) 74vw, (max-width: 1024px) 42vw, 260px"
                  />
                  <img
                    src={`/images/screenshots/${shot.slug}.png`}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    alt={shot.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
              <span className="truncate text-sm font-medium text-(--ink-primary)">
                {shot.caption}
              </span>
              <span className="tabular-nums shrink-0 font-mono text-xs text-(--ink-secondary)">
                {shot.id}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Native <dialog> lightbox (browser-managed modal focus, Escape, top layer) */}
      <dialog
        ref={dialogRef}
        {...closedByProp}
        aria-label={
          activeShot
            ? `Screenshot preview: ${activeShot.caption}`
            : 'Screenshot preview'
        }
        onKeyDown={handleDialogKeyDown}
        className="m-auto w-fit max-w-[min(96vw,560px)] rounded-3xl border border-(--hairline-solid) bg-(--bg-surface) p-0 text-(--ink-primary) shadow-2xl"
      >
        {activeShot && selectedIndex !== null && (
          <div className="flex flex-col items-center gap-3 p-3 sm:p-4">
            <div className="flex w-full items-center justify-between gap-3 px-1">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-(--ink-primary)">
                  {activeShot.caption}
                </p>
                <p className="tabular-nums text-xs text-(--ink-secondary)">
                  {selectedIndex + 1} / {activeShots.length}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                autoFocus
                aria-label="Close screenshot preview"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--control-border) bg-(--bg-elevated) text-(--ink-primary) transition-colors hover:border-(--ink-primary)"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex w-full items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous screenshot"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--control-border) bg-(--bg-elevated) text-(--ink-primary) transition-colors hover:border-(--ink-primary)"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="overflow-hidden rounded-[24px] border border-(--hairline) bg-(--bg-canvas)">
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`/images/screenshots/${activeShot.slug}.webp`}
                  />
                  <img
                    src={`/images/screenshots/${activeShot.slug}.png`}
                    width={activeShot.width}
                    height={activeShot.height}
                    decoding="async"
                    alt={activeShot.alt}
                    className="block max-h-[80dvh] w-auto object-contain"
                  />
                </picture>
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next screenshot"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--control-border) bg-(--bg-elevated) text-(--ink-primary) transition-colors hover:border-(--ink-primary)"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
