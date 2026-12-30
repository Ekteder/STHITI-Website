import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export type AppRoute = '/' | '/privacy' | '/delete-account';
export type ThemeMode = 'dark' | 'light';

interface HeaderProps {
  currentRoute: AppRoute;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Header({
  currentRoute,
  theme,
  onToggleTheme,
  onNavigate,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(route, hash);
  };

  const nextThemeLabel = theme === 'dark' ? 'Paper' : 'Obsidian';

  return (
    <header
      className={[
        'sticky top-0 z-40 h-16 transition-[background-color,border-color] duration-200',
        scrolled || menuOpen
          ? 'bg-(--bg-canvas)/90 border-b border-(--hairline) backdrop-blur-md'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[15px] font-semibold tracking-[0.04em] text-(--ink-primary) no-underline transition-opacity hover:opacity-85"
        >
          <img
            src="/images/app-logo.png"
            width={28}
            height={28}
            alt=""
            className="h-7 w-7 rounded-[8px] border border-(--hairline)"
          />
          <span className="whitespace-nowrap">
            {siteConfig.brandLatin} ·{' '}
            <span className="font-bengali">{siteConfig.brandBengali}</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          <a
            href="/#features"
            onClick={(e) => handleLinkClick(e, '/', '#features')}
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-(--ink-secondary) transition-colors hover:text-(--ink-primary)"
          >
            Features
          </a>
          <a
            href="/#screenshots"
            onClick={(e) => handleLinkClick(e, '/', '#screenshots')}
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-(--ink-secondary) transition-colors hover:text-(--ink-primary)"
          >
            Screenshots
          </a>
          <a
            href="/privacy"
            onClick={(e) => handleLinkClick(e, '/privacy')}
            aria-current={currentRoute === '/privacy' ? 'page' : undefined}
            className={[
              'inline-flex min-h-[44px] items-center text-sm font-medium transition-colors hover:text-(--ink-primary)',
              currentRoute === '/privacy'
                ? 'text-(--ink-primary)'
                : 'text-(--ink-secondary)',
            ].join(' ')}
          >
            Privacy
          </a>
          <a
            href="/delete-account"
            onClick={(e) => handleLinkClick(e, '/delete-account')}
            aria-current={currentRoute === '/delete-account' ? 'page' : undefined}
            className={[
              'inline-flex min-h-[44px] items-center text-sm font-medium transition-colors hover:text-(--ink-primary)',
              currentRoute === '/delete-account'
                ? 'text-(--ink-primary)'
                : 'text-(--ink-secondary)',
            ].join(' ')}
          >
            Delete account
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${nextThemeLabel} theme`}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-(--control-border) bg-(--bg-surface) px-3.5 text-xs font-medium text-(--ink-primary) transition-colors hover:border-(--ink-primary) hover:bg-(--bg-elevated) active:scale-[0.98]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{nextThemeLabel}</span>
          </button>

          <a
            href={siteConfig.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center rounded-full bg-(--accent) px-4 text-xs font-semibold text-(--on-primary) transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            Get app
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${nextThemeLabel} theme`}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-(--control-border) bg-(--bg-surface) text-(--ink-primary) transition-colors hover:bg-(--bg-elevated) active:scale-[0.96]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-(--control-border) bg-(--bg-surface) text-(--ink-primary) transition-colors hover:bg-(--bg-elevated) active:scale-[0.96]"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-b border-(--hairline) bg-(--bg-canvas) px-5 pb-6 pt-3 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="/#features"
              onClick={(e) => handleLinkClick(e, '/', '#features')}
              className="flex min-h-[48px] items-center rounded-xl px-3 text-base font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-elevated)"
            >
              Features
            </a>
            <a
              href="/#screenshots"
              onClick={(e) => handleLinkClick(e, '/', '#screenshots')}
              className="flex min-h-[48px] items-center rounded-xl px-3 text-base font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-elevated)"
            >
              Screenshots
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              aria-current={currentRoute === '/privacy' ? 'page' : undefined}
              className="flex min-h-[48px] items-center rounded-xl px-3 text-base font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-elevated)"
            >
              Privacy
            </a>
            <a
              href="/delete-account"
              onClick={(e) => handleLinkClick(e, '/delete-account')}
              aria-current={currentRoute === '/delete-account' ? 'page' : undefined}
              className="flex min-h-[48px] items-center rounded-xl px-3 text-base font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-elevated)"
            >
              Delete account
            </a>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-(--hairline) pt-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-(--control-border) bg-(--bg-surface) px-4 text-sm font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-elevated)"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Switch to {nextThemeLabel}</span>
            </button>
            <a
              href={siteConfig.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-(--accent) px-4 text-sm font-semibold text-(--on-primary) transition-opacity hover:opacity-90"
            >
              Get app
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
