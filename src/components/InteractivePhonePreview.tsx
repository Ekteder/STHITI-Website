import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Delete,
  Fingerprint,
  Moon,
  Shield,
  Sun,
  WifiOff,
} from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import {
  BUDGET_LIMITS_BDT,
  CURRENCIES,
  ENTRY_CATEGORIES,
  INITIAL_BALANCE_BDT,
  INITIAL_EXPENSE_BDT,
  INITIAL_INCOME_BDT,
  INITIAL_TRANSACTIONS,
  QUICK_TEMPLATES,
  SWITCHER_CURRENCIES,
  WEEKLY_CATEGORY_BUDGETS,
  WEEKLY_SPEND_SERIES,
  type BudgetPeriod,
  type CategoryKey,
  type CurrencyCode,
  type EntryType,
  type PreviewTransaction,
} from '@/data/sthitiData';
import {
  evaluateSafeMath,
  formatMoney,
  hasDivisionByZero,
} from '@/utils/safeMath';
import type { ThemeMode } from '@/components/Header';

type PreviewTab = 'overview' | 'quick-entry' | 'plan';
type PreviewMode = 'interactive' | 'real-screen';

interface InteractivePhonePreviewProps {
  pageTheme: ThemeMode;
}

const PREVIEW_TABS: readonly { id: PreviewTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'quick-entry', label: 'Quick Entry' },
  { id: 'plan', label: 'Plan' },
];

const KEYPAD_KEYS: readonly { label: string; value: string; kind: 'num' | 'op' | 'clear' | 'back' }[] = [
  { label: '7', value: '7', kind: 'num' },
  { label: '8', value: '8', kind: 'num' },
  { label: '9', value: '9', kind: 'num' },
  { label: '÷', value: '÷', kind: 'op' },
  { label: '4', value: '4', kind: 'num' },
  { label: '5', value: '5', kind: 'num' },
  { label: '6', value: '6', kind: 'num' },
  { label: '×', value: '×', kind: 'op' },
  { label: '1', value: '1', kind: 'num' },
  { label: '2', value: '2', kind: 'num' },
  { label: '3', value: '3', kind: 'num' },
  { label: '−', value: '−', kind: 'op' },
  { label: 'C', value: 'C', kind: 'clear' },
  { label: '0', value: '0', kind: 'num' },
  { label: '.', value: '.', kind: 'num' },
  { label: '+', value: '+', kind: 'op' },
];

export function InteractivePhonePreview({
  pageTheme,
}: InteractivePhonePreviewProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('overview');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('interactive');
  const [previewTheme, setPreviewTheme] = useState<ThemeMode>(pageTheme);
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>('BDT');
  const [showAllCurrencies, setShowAllCurrencies] = useState(false);

  // Shared interactive ledger state (stored in BDT for offline FX conversion)
  const [transactions, setTransactions] = useState<PreviewTransaction[]>([
    ...INITIAL_TRANSACTIONS,
  ]);
  const [balanceBdt, setBalanceBdt] = useState<number>(INITIAL_BALANCE_BDT);
  const [incomeBdt, setIncomeBdt] = useState<number>(INITIAL_INCOME_BDT);
  const [expenseBdt, setExpenseBdt] = useState<number>(INITIAL_EXPENSE_BDT);
  const [extraCategoryBdt, setExtraCategoryBdt] = useState<Partial<Record<CategoryKey, number>>>({});
  const [extraTodayBdt, setExtraTodayBdt] = useState<number>(0);

  // Quick Entry state
  const [entryType, setEntryType] = useState<EntryType>('expense');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('Dining out');
  const [expression, setExpression] = useState<string>('450+180');
  const [entryNote, setEntryNote] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [statusKind, setStatusKind] = useState<'success' | 'error'>('success');

  // Plan state
  const [budgetPeriod, setBudgetPeriod] = useState<BudgetPeriod>('weekly');

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Sync scoped preview theme when user toggles the global page theme
  useEffect(() => {
    setPreviewTheme(pageTheme);
  }, [pageTheme]);

  const currency =
    CURRENCIES.find((item) => item.code === currencyCode) ?? CURRENCIES[0];

  const divByZero = hasDivisionByZero(expression);
  const evaluatedInput = divByZero ? null : evaluateSafeMath(expression);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % PREVIEW_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + PREVIEW_TABS.length) % PREVIEW_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = PREVIEW_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTab(PREVIEW_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleKeypadPress = (key: string) => {
    setStatusMessage('');
    setStatusKind('success');
    if (key === 'C') {
      setExpression('');
      setEntryNote('');
      return;
    }
    if (key === 'BACK') {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }
    setExpression((prev) => {
      if (prev.length >= 18) return prev;
      const isOp = ['+', '−', '×', '÷'].includes(key);
      if (isOp && prev.length === 0) return prev;
      if (isOp && ['+', '−', '×', '÷'].includes(prev[prev.length - 1])) {
        return prev.slice(0, -1) + key;
      }
      return prev + key;
    });
  };

  const handleTemplateSelect = (
    label: string,
    category: CategoryKey,
    amountBdt: number,
  ) => {
    const converted = Number((amountBdt * currency.rateFromBdt).toFixed(currency.decimals));
    setEntryType('expense');
    setSelectedCategory(category);
    setExpression(String(converted));
    setEntryNote(label);
    setStatusMessage('');
  };

  const handleSaveEntry = () => {
    if (divByZero) {
      setStatusKind('error');
      setStatusMessage('Cannot divide by zero.');
      return;
    }
    if (evaluatedInput === null || evaluatedInput <= 0) {
      setStatusKind('error');
      setStatusMessage('Enter an amount greater than zero.');
      return;
    }

    const amountBdt = evaluatedInput / currency.rateFromBdt;
    const category: CategoryKey = entryType === 'income' ? 'Income' : selectedCategory;
    const title =
      entryNote.trim() ||
      (entryType === 'income'
        ? 'Sample income'
        : entryType === 'transfer'
          ? 'Savings transfer'
          : category);

    const newTx: PreviewTransaction = {
      id: `tx-${Date.now()}`,
      title,
      category,
      type: entryType,
      amountBdt,
      dateLabel: 'Just now',
    };

    setTransactions((prev) => [newTx, ...prev].slice(0, 6));
    if (entryType === 'expense') {
      setBalanceBdt((prev) => prev - amountBdt);
      setExpenseBdt((prev) => prev + amountBdt);
      setExtraTodayBdt((prev) => prev + amountBdt);
      setExtraCategoryBdt((prev) => ({
        ...prev,
        [category]: (prev[category] ?? 0) + amountBdt,
      }));
    } else if (entryType === 'income') {
      setBalanceBdt((prev) => prev + amountBdt);
      setIncomeBdt((prev) => prev + amountBdt);
    }

    const formatted = formatMoney(amountBdt, currency, {
      showDecimals: currency.decimals > 0,
    });
    setStatusKind('success');
    setStatusMessage(`Added ${formatted} to preview ledger.`);
    setEntryNote('');
  };

  // Compute live weekly bar chart values (Fri absorbs new preview expenses)
  const weeklySeries = WEEKLY_SPEND_SERIES.map((point, idx) =>
    idx === WEEKLY_SPEND_SERIES.length - 1
      ? { ...point, amountBdt: point.amountBdt + extraTodayBdt }
      : point,
  );
  const maxWeeklyBar = Math.max(...weeklySeries.map((p) => p.amountBdt), 1);
  const totalWeeklySpentBdt = weeklySeries.reduce((sum, p) => sum + p.amountBdt, 0);

  // Compute live Plan period numbers
  const activeBudgetConfig = BUDGET_LIMITS_BDT[budgetPeriod];
  const periodSpentBdt = activeBudgetConfig.baseSpentBdt + extraTodayBdt;
  const periodLeftBdt = Math.max(0, activeBudgetConfig.limitBdt - periodSpentBdt);
  const periodRatio = Math.min(100, Math.round((periodSpentBdt / activeBudgetConfig.limitBdt) * 100));

  // Compute live category breakdown & donut segments
  const categoryItems = WEEKLY_CATEGORY_BUDGETS.map((cat) => {
    const spent = cat.spentBdt + (extraCategoryBdt[cat.key] ?? 0);
    const pct = Math.round((spent / cat.limitBdt) * 100);
    return { ...cat, spentBdt: spent, pct };
  });
  const totalCategorySpent = categoryItems.reduce((acc, c) => acc + c.spentBdt, 0) || 1;
  const donutRadius = 38;
  const donutCircumference = 2 * Math.PI * donutRadius;
  let cumulativeOffset = 0;

  const visibleCurrencies = showAllCurrencies
    ? CURRENCIES
    : CURRENCIES.slice(0, 5);

  const realScreenSlug =
    previewTheme === 'dark' ? '02-overview-dark' : '10-overview-light';
  const realScreenAlt =
    previewTheme === 'dark'
      ? 'Real Sthiti Overview screen captured on Android in Obsidian Dark.'
      : 'Real Sthiti Overview screen captured on Android in Paper Light.';

  const scrollToScreenshots = () => {
    document
      .getElementById('screenshots')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="phone-preview" className="mx-auto w-full max-w-[356px] scroll-mt-24">
      {/* Mode toggle pill: Interactive vs Real screen */}
      <div className="mb-3 flex items-center justify-center">
        <div
          role="group"
          aria-label="Preview display mode"
          className="inline-flex items-center rounded-full border border-(--control-border) bg-(--bg-surface) p-0.5"
        >
          <button
            type="button"
            aria-pressed={previewMode === 'interactive'}
            onClick={() => setPreviewMode('interactive')}
            className={[
              'min-h-[34px] cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors',
              previewMode === 'interactive'
                ? 'bg-(--accent) text-(--on-primary)'
                : 'text-(--ink-secondary) hover:text-(--ink-primary)',
            ].join(' ')}
          >
            Interactive
          </button>
          <button
            type="button"
            aria-pressed={previewMode === 'real-screen'}
            onClick={() => setPreviewMode('real-screen')}
            className={[
              'min-h-[34px] cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors',
              previewMode === 'real-screen'
                ? 'bg-(--accent) text-(--on-primary)'
                : 'text-(--ink-secondary) hover:text-(--ink-primary)',
            ].join(' ')}
          >
            Real screen
          </button>
        </div>
      </div>

      {/* External controls outside fixed-height phone frame (zero CLS) */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center rounded-full border border-(--control-border) bg-(--bg-surface) p-0.5"
          role="group"
          aria-label="Preview currency"
        >
          {SWITCHER_CURRENCIES.map((code) => {
            const active = currencyCode === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setCurrencyCode(code)}
                aria-pressed={active}
                disabled={previewMode === 'real-screen'}
                className={[
                  'min-h-[34px] cursor-pointer rounded-full px-3 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45',
                  active
                    ? 'bg-(--accent) text-(--on-primary)'
                    : 'text-(--ink-secondary) hover:text-(--ink-primary)',
                ].join(' ')}
              >
                {code}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            setPreviewTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
          aria-label={`Switch preview to ${previewTheme === 'dark' ? 'Paper Light' : 'Obsidian Dark'}`}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-(--control-border) bg-(--bg-surface) px-3 text-xs font-medium text-(--ink-primary) transition-colors hover:bg-(--bg-elevated)"
        >
          {previewTheme === 'dark' ? (
            <>
              <Moon className="h-3.5 w-3.5 text-(--ink-secondary)" aria-hidden="true" />
              <span>Obsidian Dark</span>
            </>
          ) : (
            <>
              <Sun className="h-3.5 w-3.5 text-(--accent-warning)" aria-hidden="true" />
              <span>Paper Light</span>
            </>
          )}
        </button>
      </div>

      {/* Accessible tablist with underline indicator */}
      {previewMode === 'interactive' && (
        <div
          role="tablist"
          aria-label="Sthiti app preview screens"
          className="mb-4 grid grid-cols-3 border-b border-(--hairline)"
        >
          {PREVIEW_TABS.map((tab, index) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={[
                  'min-h-[44px] cursor-pointer border-b-2 text-xs font-semibold transition-colors',
                  isSelected
                    ? 'border-(--accent) text-(--ink-primary)'
                    : 'border-transparent text-(--ink-secondary) hover:text-(--ink-primary)',
                ].join(' ')}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Phone bezel frame */}
      <div className="phone-bezel-shadow mx-auto max-w-[336px] rounded-[40px] border border-(--hairline-solid) bg-[#121216] p-2">
        <div
          className={[
            'relative flex h-[568px] flex-col overflow-hidden rounded-[32px] border border-(--hairline) bg-(--bg-canvas) text-(--ink-primary) transition-colors duration-200',
            previewTheme === 'light' ? 'preview-light' : 'preview-dark',
          ].join(' ')}
        >
          {previewMode === 'real-screen' ? (
            <div className="relative h-full w-full overflow-hidden bg-(--bg-canvas)">
              <picture>
                <source
                  type="image/webp"
                  srcSet={`/images/screenshots/${realScreenSlug}-540w.webp 540w, /images/screenshots/${realScreenSlug}.webp 1080w`}
                  sizes="320px"
                />
                <img
                  src={`/images/screenshots/${realScreenSlug}.png`}
                  width={1080}
                  height={2256}
                  decoding="async"
                  alt={realScreenAlt}
                  className="h-full w-full object-cover object-top"
                />
              </picture>
            </div>
          ) : (
            <>
          {/* Status bar */}
          <div className="flex h-8 shrink-0 items-center justify-between px-5 pt-1 text-[11px] font-medium text-(--ink-secondary)">
            <span className="tabular-nums text-(--ink-primary)">9:41</span>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px]">
                <WifiOff className="h-3 w-3" aria-hidden="true" />
                Offline
              </span>
              <Shield className="h-3 w-3 text-(--accent-income)" aria-hidden="true" />
            </div>
          </div>

          {/* Screen content */}
          <div className="flex-1 overflow-y-auto px-4 pb-3 pt-2">
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div
                role="tabpanel"
                id="panel-overview"
                aria-labelledby="tab-overview"
                className="flex h-full flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold tracking-[0.06em]">
                    {siteConfig.brandLatin}{' '}
                    <span className="text-(--ink-secondary)">·</span>{' '}
                    <span className="font-bengali text-[13px]">
                      {siteConfig.brandBengali}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="inline-flex items-center gap-1 rounded-full border border-(--hairline) bg-(--bg-surface) px-2 py-0.5 text-[9.5px] font-medium text-(--ink-secondary)">
                      <Fingerprint className="h-2.5 w-2.5 text-(--accent-income)" aria-hidden="true" />
                      Biometric on
                    </span>
                  </div>
                </div>

                {/* Balance card */}
                <div className="rounded-2xl border border-(--hairline) bg-(--bg-surface) p-3.5">
                  <div className="flex items-center justify-between text-[11px] text-(--ink-secondary)">
                    <span>Total balance</span>
                    <span className="rounded bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[9.5px] text-(--ink-primary)">
                      FLAG_SECURE
                    </span>
                  </div>
                  <div className="tabular-nums mt-1 text-[26px] font-semibold tracking-[-0.02em] text-(--ink-primary)">
                    {formatMoney(balanceBdt, currency)}
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 border-t border-(--hairline) pt-2.5">
                    <div className="flex items-center gap-1.5">
                      <ArrowDownLeft
                        className="h-3.5 w-3.5 shrink-0 text-(--accent-income)"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-[10px] text-(--ink-secondary)">
                          Income
                        </div>
                        <div className="tabular-nums text-xs font-semibold text-(--accent-income)">
                          {formatMoney(incomeBdt, currency, {
                            showDecimals: false,
                            signed: true,
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-(--accent-expense)"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-[10px] text-(--ink-secondary)">
                          Expenses
                        </div>
                        <div className="tabular-nums text-xs font-semibold text-(--accent-expense)">
                          {formatMoney(-expenseBdt, currency, {
                            showDecimals: false,
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 7-day Sat-Fri chart */}
                <div className="rounded-2xl border border-(--hairline) bg-(--bg-surface) p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-(--ink-primary)">
                      Weekly spend (Sat-Fri)
                    </span>
                    <span className="tabular-nums text-[11px] text-(--ink-secondary)">
                      {formatMoney(totalWeeklySpentBdt, currency, {
                        showDecimals: false,
                      })}
                    </span>
                  </div>
                  <p className="sr-only">
                    Sample seven-day spending from Saturday to Friday, totaling{' '}
                    {formatMoney(totalWeeklySpentBdt, currency, {
                      showDecimals: false,
                    })}{' '}
                    in {currency.code}.
                  </p>
                  <div
                    className="mt-3 grid h-[74px] grid-cols-7 items-end gap-1.5"
                    aria-hidden="true"
                  >
                    {weeklySeries.map((pt, idx) => {
                      const heightPct = Math.max(
                        14,
                        Math.round((pt.amountBdt / maxWeeklyBar) * 100),
                      );
                      const isPeak = idx === weeklySeries.length - 1 || idx === 5;
                      return (
                        <div
                          key={pt.day}
                          className="flex h-full flex-col items-center justify-end gap-1"
                        >
                          <div
                            className="w-full rounded-t-sm transition-all duration-300"
                            style={{
                              height: `${heightPct}%`,
                              backgroundColor: isPeak
                                ? 'var(--accent)'
                                : 'var(--bg-elevated)',
                              border: '1px solid var(--hairline)',
                            }}
                          />
                          <span className="text-[9.5px] text-(--ink-secondary)">
                            {pt.day}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent transactions */}
                <div className="flex-1 rounded-2xl border border-(--hairline) bg-(--bg-surface) p-3">
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="font-medium text-(--ink-primary)">
                      Recent activity
                    </span>
                    <span className="text-(--ink-secondary)">
                      {transactions.length} entries
                    </span>
                  </div>
                  <ul className="divide-y divide-(--hairline)">
                    {transactions.slice(0, 4).map((tx) => (
                      <li
                        key={tx.id}
                        className="flex items-center justify-between gap-2 py-2"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-(--bg-elevated)">
                            {tx.type === 'income' ? (
                              <ArrowDownLeft
                                className="h-3.5 w-3.5 text-(--accent-income)"
                                aria-hidden="true"
                              />
                            ) : tx.type === 'transfer' ? (
                              <ArrowLeftRight
                                className="h-3.5 w-3.5 text-(--accent-transfer)"
                                aria-hidden="true"
                              />
                            ) : (
                              <ArrowUpRight
                                className="h-3.5 w-3.5 text-(--accent-expense)"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-medium text-(--ink-primary)">
                              {tx.title}
                            </div>
                            <div className="text-[10px] text-(--ink-secondary)">
                              {tx.dateLabel}
                            </div>
                          </div>
                        </div>
                        <span
                          className={[
                            'tabular-nums shrink-0 text-xs font-semibold',
                            tx.type === 'income'
                              ? 'text-(--accent-income)'
                              : tx.type === 'transfer'
                                ? 'text-(--accent-transfer)'
                                : 'text-(--accent-expense)',
                          ].join(' ')}
                        >
                          {tx.type === 'expense'
                            ? formatMoney(-tx.amountBdt, currency, {
                                showDecimals: false,
                              })
                            : tx.type === 'income'
                              ? formatMoney(tx.amountBdt, currency, {
                                  showDecimals: false,
                                  signed: true,
                                })
                              : formatMoney(tx.amountBdt, currency, {
                                  showDecimals: false,
                                })}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* QUICK ENTRY TAB */}
            {activeTab === 'quick-entry' && (
              <div
                role="tabpanel"
                id="panel-quick-entry"
                aria-labelledby="tab-quick-entry"
                className="flex h-full flex-col justify-between gap-2.5"
              >
                {/* Mode selector chips */}
                <div
                  className="grid grid-cols-3 gap-1.5"
                  role="group"
                  aria-label="Entry type"
                >
                  {(
                    [
                      { id: 'expense', label: 'Expense' },
                      { id: 'income', label: 'Income' },
                      { id: 'transfer', label: 'Transfer' },
                    ] as const
                  ).map((mode) => {
                    const active = entryType === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setEntryType(mode.id)}
                        className={[
                          'min-h-[34px] cursor-pointer rounded-full border text-[11px] font-medium transition-colors',
                          active
                            ? 'border-(--accent) bg-(--accent) text-(--on-primary)'
                            : 'border-(--hairline) bg-(--bg-surface) text-(--ink-secondary) hover:text-(--ink-primary)',
                        ].join(' ')}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>

                {/* Expression display */}
                <div className="rounded-2xl border border-(--hairline) bg-(--bg-surface) px-3.5 py-2.5 text-right">
                  <div className="flex items-center justify-between text-[10px] text-(--ink-secondary)">
                    <span>{currency.code} keypad</span>
                    <button
                      type="button"
                      onClick={() => handleKeypadPress('BACK')}
                      aria-label="Delete last digit"
                      className="inline-flex min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center rounded-md border border-(--hairline) bg-(--bg-elevated) text-(--ink-primary) hover:border-(--control-border)"
                    >
                      <Delete className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="tabular-nums mt-1 min-h-[20px] truncate font-mono text-xs text-(--ink-secondary)">
                    {expression || '0'}
                  </div>
                  <div
                    className={[
                      'tabular-nums mt-0.5 truncate text-2xl font-semibold tracking-[-0.02em]',
                      divByZero ? 'text-(--accent-expense)' : 'text-(--ink-primary)',
                    ].join(' ')}
                  >
                    {divByZero
                      ? 'Divide by 0'
                      : `${currency.symbol}${(evaluatedInput ?? 0).toLocaleString('en-US', {
                          minimumFractionDigits: 0,
                          maximumFractionDigits: currency.decimals,
                        })}`}
                  </div>
                </div>

                {/* 1-tap templates */}
                <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto py-0.5">
                  {QUICK_TEMPLATES.map((tpl) => {
                    const tplLabel = formatMoney(tpl.amountBdt, currency, {
                      showDecimals: false,
                    });
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() =>
                          handleTemplateSelect(tpl.label, tpl.category, tpl.amountBdt)
                        }
                        className="tabular-nums shrink-0 cursor-pointer rounded-full border border-(--hairline) bg-(--bg-elevated) px-2.5 py-1.5 text-[10.5px] font-medium text-(--ink-primary) transition-colors hover:border-(--accent)"
                      >
                        {tpl.label} {tplLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Category pill row */}
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <label
                    htmlFor="preview-category"
                    className="text-(--ink-secondary)"
                  >
                    Category
                  </label>
                  <select
                    id="preview-category"
                    value={selectedCategory}
                    disabled={entryType === 'income'}
                    onChange={(e) =>
                      setSelectedCategory(e.target.value as CategoryKey)
                    }
                    className="min-h-[34px] rounded-lg border border-(--hairline) bg-(--bg-surface) px-2.5 text-[11px] font-medium text-(--ink-primary) disabled:opacity-50"
                  >
                    {ENTRY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4x4 tactile glass keypad */}
                <div className="grid grid-cols-4 gap-1.5">
                  {KEYPAD_KEYS.map((key) => (
                    <button
                      key={key.label}
                      type="button"
                      aria-label={key.kind === 'clear' ? 'Clear amount' : undefined}
                      onClick={() => handleKeypadPress(key.value)}
                      className={[
                        'min-h-[44px] cursor-pointer rounded-xl border text-sm font-semibold transition-colors active:scale-[0.97]',
                        key.kind === 'op'
                          ? 'border-(--hairline) bg-(--bg-elevated) text-(--accent-income) hover:border-(--accent)'
                          : key.kind === 'clear'
                            ? 'border-(--hairline) bg-(--bg-elevated) text-(--accent-expense) hover:border-(--accent-expense)'
                            : 'border-(--hairline) bg-(--bg-surface) text-(--ink-primary) hover:bg-(--bg-elevated)',
                      ].join(' ')}
                    >
                      {key.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={handleSaveEntry}
                    className="min-h-[44px] w-full cursor-pointer rounded-xl bg-(--accent) text-sm font-semibold text-(--on-primary) transition-opacity hover:opacity-90 active:scale-[0.99]"
                  >
                    Save entry
                  </button>
                  <p
                    role="status"
                    aria-live="polite"
                    className={[
                      'min-h-[16px] text-center text-[10.5px] font-medium',
                      statusKind === 'error'
                        ? 'text-(--accent-expense)'
                        : 'text-(--accent-income)',
                    ].join(' ')}
                  >
                    {statusMessage}
                  </p>
                </div>
              </div>
            )}

            {/* PLAN TAB */}
            {activeTab === 'plan' && (
              <div
                role="tabpanel"
                id="panel-plan"
                aria-labelledby="tab-plan"
                className="flex h-full flex-col gap-3"
              >
                {/* Period tabs */}
                <div
                  className="grid grid-cols-3 gap-1 rounded-xl border border-(--hairline) bg-(--bg-surface) p-1"
                  role="group"
                  aria-label="Budget period"
                >
                  {(
                    [
                      { id: 'daily', label: 'Daily' },
                      { id: 'weekly', label: 'Weekly' },
                      { id: 'monthly', label: 'Monthly' },
                    ] as const
                  ).map((p) => {
                    const active = budgetPeriod === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setBudgetPeriod(p.id)}
                        className={[
                          'min-h-[32px] cursor-pointer rounded-lg text-[11px] font-medium transition-colors',
                          active
                            ? 'bg-(--bg-elevated) text-(--ink-primary)'
                            : 'text-(--ink-secondary) hover:text-(--ink-primary)',
                        ].join(' ')}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>

                {/* Summary budget card */}
                <div className="rounded-2xl border border-(--hairline) bg-(--bg-surface) p-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-(--ink-primary)">
                    <span>{activeBudgetConfig.label}</span>
                    <span className="tabular-nums text-(--ink-secondary)">
                      {periodRatio}%
                    </span>
                  </div>
                  <div className="tabular-nums mt-1.5 text-sm font-semibold text-(--ink-primary)">
                    {formatMoney(periodSpentBdt, currency, {
                      showDecimals: false,
                    })}{' '}
                    of{' '}
                    {formatMoney(activeBudgetConfig.limitBdt, currency, {
                      showDecimals: false,
                    })}{' '}
                    spent
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-(--bg-elevated)">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${periodRatio}%`,
                        backgroundColor:
                          periodRatio >= 90
                            ? 'var(--accent-warning)'
                            : 'var(--accent)',
                      }}
                    />
                  </div>
                  <div className="tabular-nums mt-1.5 text-[11px] text-(--ink-secondary)">
                    {formatMoney(periodLeftBdt, currency, {
                      showDecimals: false,
                    })}{' '}
                    left
                  </div>
                </div>

                {/* Donut + Category breakdown */}
                <div className="rounded-2xl border border-(--hairline) bg-(--bg-surface) p-3.5">
                  <div className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-[88px] w-[88px] shrink-0 -rotate-90"
                      role="img"
                      aria-label="Category spending donut chart"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r={donutRadius}
                        fill="none"
                        stroke="var(--bg-elevated)"
                        strokeWidth="12"
                      />
                      {categoryItems.map((cat) => {
                        const segLength =
                          (cat.spentBdt / totalCategorySpent) *
                          donutCircumference;
                        const dashOffset = -cumulativeOffset;
                        cumulativeOffset += segLength;
                        return (
                          <circle
                            key={cat.key}
                            cx="50"
                            cy="50"
                            r={donutRadius}
                            fill="none"
                            stroke={cat.colorVar}
                            strokeWidth="12"
                            strokeDasharray={`${segLength} ${donutCircumference}`}
                            strokeDashoffset={dashOffset}
                          />
                        );
                      })}
                    </svg>
                    <div className="min-w-0 flex-1 space-y-2">
                      {categoryItems.map((cat) => (
                        <div key={cat.key} className="text-[11px]">
                          <div className="flex items-center justify-between gap-1">
                            <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-(--ink-primary)">
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: cat.colorVar }}
                              />
                              <span className="truncate">{cat.key}</span>
                            </span>
                            <span className="tabular-nums shrink-0 text-(--ink-secondary)">
                              {formatMoney(cat.spentBdt, currency, {
                                showDecimals: false,
                              })}
                            </span>
                          </div>
                          {cat.key === 'Dining out' && cat.pct >= 85 && (
                            <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-medium text-(--accent-warning)">
                              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                              <span>{cat.pct}% used · Near limit</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 10-currency strip */}
                <div className="rounded-2xl border border-(--hairline) bg-(--bg-surface) p-3">
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="font-medium text-(--ink-primary)">
                      10 built-in currencies
                    </span>
                    <button
                      type="button"
                      aria-expanded={showAllCurrencies}
                      onClick={() => setShowAllCurrencies((prev) => !prev)}
                      className="inline-flex min-h-[32px] cursor-pointer items-center rounded-md px-2 font-medium text-(--accent-income) hover:underline pointer-coarse:min-h-[44px]"
                    >
                      {showAllCurrencies ? 'Show less' : '+5 more'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {visibleCurrencies.map((c) => {
                      const active = c.code === currencyCode;
                      return (
                        <button
                          key={c.code}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setCurrencyCode(c.code)}
                          className={[
                            'inline-flex min-h-[32px] cursor-pointer items-center rounded-md border px-2.5 font-mono text-[10px] font-medium transition-colors',
                            active
                              ? 'border-(--accent) bg-(--bg-elevated) text-(--accent-income)'
                              : 'border-(--hairline) bg-(--bg-canvas) text-(--ink-secondary) hover:text-(--ink-primary)',
                          ].join(' ')}
                        >
                          {c.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom gesture bar */}
          <div className="flex h-5 shrink-0 items-center justify-center">
            <div className="h-1 w-24 rounded-full bg-(--ink-secondary)/40" />
          </div>
            </>
          )}
        </div>
      </div>

      {previewMode === 'real-screen' ? (
        <div className="mt-3 flex flex-col items-center gap-1.5 text-center">
          <p className="text-xs leading-relaxed text-(--ink-secondary)">
            Real Android capture ({previewTheme === 'dark' ? 'Obsidian Dark' : 'Paper Light'}).
          </p>
          <button
            type="button"
            onClick={scrollToScreenshots}
            className="inline-flex min-h-[36px] cursor-pointer items-center px-2 text-xs font-medium text-(--accent-income) underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            View all 13 screens
          </button>
        </div>
      ) : (
        <p className="mt-3 text-center text-xs leading-relaxed text-(--ink-secondary)">
          Interactive preview with sample {currency.code} figures. Tap digits
          inside Quick Entry to try calculations.
        </p>
      )}
    </div>
  );
}
