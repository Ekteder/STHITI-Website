export type CurrencyCode =
  | 'BDT'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'INR'
  | 'CAD'
  | 'AUD'
  | 'JPY'
  | 'SGD'
  | 'AED';

export interface CurrencyInfo {
  readonly code: CurrencyCode;
  readonly symbol: string;
  readonly name: string;
  /** Offline FX rate converting 1 BDT into this currency */
  readonly rateFromBdt: number;
  readonly decimals: number;
}

export const CURRENCIES: readonly CurrencyInfo[] = [
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka', rateFromBdt: 1, decimals: 2 },
  { code: 'USD', symbol: '$', name: 'US Dollar', rateFromBdt: 0.0084, decimals: 2 },
  { code: 'EUR', symbol: '€', name: 'Euro', rateFromBdt: 0.0077, decimals: 2 },
  { code: 'GBP', symbol: '£', name: 'British Pound', rateFromBdt: 0.0066, decimals: 2 },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rateFromBdt: 0.71, decimals: 2 },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rateFromBdt: 0.0117, decimals: 2 },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rateFromBdt: 0.0128, decimals: 2 },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rateFromBdt: 1.29, decimals: 0 },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', rateFromBdt: 0.0112, decimals: 2 },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', rateFromBdt: 0.0309, decimals: 2 },
] as const;

export const SWITCHER_CURRENCIES: readonly CurrencyCode[] = ['BDT', 'USD', 'EUR'];

export type EntryType = 'expense' | 'income' | 'transfer';

export type CategoryKey =
  | 'Groceries'
  | 'Dining out'
  | 'Transport'
  | 'Utilities'
  | 'Savings'
  | 'Income';

export interface PreviewTransaction {
  readonly id: string;
  readonly title: string;
  readonly category: CategoryKey;
  readonly type: EntryType;
  /** Always stored in BDT inside the sample preview state */
  readonly amountBdt: number;
  readonly dateLabel: string;
}

export const INITIAL_BALANCE_BDT = 48620;
export const INITIAL_INCOME_BDT = 62000;
export const INITIAL_EXPENSE_BDT = 13380;

export const INITIAL_TRANSACTIONS: readonly PreviewTransaction[] = [
  {
    id: 'tx-groceries',
    title: 'Groceries',
    category: 'Groceries',
    type: 'expense',
    amountBdt: 1450,
    dateLabel: 'Today',
  },
  {
    id: 'tx-commute',
    title: 'Bus & rickshaw',
    category: 'Transport',
    type: 'expense',
    amountBdt: 280,
    dateLabel: 'Today',
  },
  {
    id: 'tx-savings',
    title: 'Savings transfer',
    category: 'Savings',
    type: 'transfer',
    amountBdt: 5000,
    dateLabel: 'Yesterday',
  },
];

export interface QuickTemplate {
  readonly id: string;
  readonly label: string;
  readonly category: CategoryKey;
  readonly amountBdt: number;
}

export const QUICK_TEMPLATES: readonly QuickTemplate[] = [
  { id: 'tpl-tea', label: 'Tea', category: 'Dining out', amountBdt: 60 },
  { id: 'tpl-commute', label: 'Commute', category: 'Transport', amountBdt: 120 },
  { id: 'tpl-lunch', label: 'Lunch', category: 'Dining out', amountBdt: 250 },
];

export const ENTRY_CATEGORIES: readonly CategoryKey[] = [
  'Groceries',
  'Dining out',
  'Transport',
  'Utilities',
  'Savings',
];

export interface DailySpendPoint {
  readonly day: string;
  readonly amountBdt: number;
}

export const WEEKLY_SPEND_SERIES: readonly DailySpendPoint[] = [
  { day: 'Sat', amountBdt: 1120 },
  { day: 'Sun', amountBdt: 680 },
  { day: 'Mon', amountBdt: 890 },
  { day: 'Tue', amountBdt: 1040 },
  { day: 'Wed', amountBdt: 760 },
  { day: 'Thu', amountBdt: 1210 },
  { day: 'Fri', amountBdt: 720 },
];

export type BudgetPeriod = 'daily' | 'weekly' | 'monthly';

export interface CategoryBudgetItem {
  readonly key: Extract<CategoryKey, 'Groceries' | 'Dining out' | 'Transport' | 'Utilities'>;
  readonly spentBdt: number;
  readonly limitBdt: number;
  readonly colorVar: string;
}

export const BUDGET_LIMITS_BDT: Record<BudgetPeriod, { label: string; baseSpentBdt: number; limitBdt: number }> = {
  daily: { label: 'Daily budget', baseSpentBdt: 920, limitBdt: 1400 },
  weekly: { label: 'Weekly budget (Sat-Fri)', baseSpentBdt: 6420, limitBdt: 8500 },
  monthly: { label: 'Monthly budget', baseSpentBdt: 13380, limitBdt: 36000 },
};

export const WEEKLY_CATEGORY_BUDGETS: readonly CategoryBudgetItem[] = [
  { key: 'Groceries', spentBdt: 2940, limitBdt: 4000, colorVar: 'var(--accent-income)' },
  { key: 'Dining out', spentBdt: 1840, limitBdt: 2000, colorVar: 'var(--accent-warning)' },
  { key: 'Transport', spentBdt: 1120, limitBdt: 1500, colorVar: 'var(--accent-transfer)' },
  { key: 'Utilities', spentBdt: 520, limitBdt: 1000, colorVar: 'var(--ink-secondary)' },
];

export interface FeatureCardItem {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly spanClass: string;
  readonly labels: readonly string[];
}

export const FEATURE_CARDS: readonly FeatureCardItem[] = [
  {
    id: 'local-sqlite',
    title: 'Local-first SQLite ledger',
    body: 'All transactions live in an on-device Room SQLite database with Write-Ahead Logging for safe writes. Preferences stay in Jetpack DataStore, and Android automatic backup is turned off with allowBackup="false".',
    spanClass: 'md:col-span-6 lg:col-span-7',
    labels: ['Room SQLite WAL', 'filesDir/receipts/', 'allowBackup="false"'],
  },
  {
    id: 'quick-entry',
    title: 'Quick Entry keypad and templates',
    body: 'Calculate split bills or multi-item runs directly on the entry keypad without opening a separate calculator. Save frequent expenses as one-tap templates.',
    spanClass: 'md:col-span-6 lg:col-span-5',
    labels: ['450 + 180 × 2', '৳810', 'Tea ৳60', 'Bus ৳120'],
  },
  {
    id: 'layered-budgets',
    title: 'Layered budgets and category charts',
    body: 'Set separate limits for daily, weekly (Sat-Fri), and monthly spending. Compare categories with visual progress bars that pair color with numeric thresholds.',
    spanClass: 'md:col-span-3 lg:col-span-4',
    labels: ['Daily', 'Sat-Fri', 'Monthly'],
  },
  {
    id: 'ten-currencies',
    title: 'Ten currencies with offline FX',
    body: 'Record spending across BDT, USD, EUR, GBP, INR, CAD, AUD, JPY, SGD, and AED. Edit exchange rates offline whenever you travel or hold foreign accounts.',
    spanClass: 'md:col-span-3 lg:col-span-4',
    labels: ['BDT', 'USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD', 'JPY', 'SGD', 'AED'],
  },
  {
    id: 'security-snapshots',
    title: 'Biometric lock, receipts, and snapshots',
    body: 'Lock the app through Android BiometricPrompt with zero raw biometric data read by Sthiti. Enable FLAG_SECURE to block screenshots, attach receipt photos stored only on device, and turn on optional encrypted Google cloud backups.',
    spanClass: 'md:col-span-6 lg:col-span-4',
    labels: ['BiometricPrompt', 'FLAG_SECURE', 'asia-south1', 'SHA-256'],
  },
];

export const TRUST_ITEMS: readonly { term: string; description: string }[] = [
  {
    term: 'Local storage',
    description:
      'Room SQLite WAL database, Jetpack DataStore, and receipt JPEGs in filesDir/receipts/. Receipt photos never upload to Firestore.',
  },
  {
    term: 'Optional cloud backup',
    description:
      'Google Sign-In via Credential Manager stores up to 10 rolling gzip-compressed JSON snapshots (each 900 KiB or smaller) in Cloud Firestore (asia-south1) with SHA-256 checksums.',
  },
  {
    term: 'Permissions',
    description:
      'INTERNET, ACCESS_NETWORK_STATE, and USE_BIOMETRIC. The system picker or camera intent opens only when you attach a receipt.',
  },
  {
    term: 'Portability',
    description:
      'Export your full ledger as JSON or CSV at any time, even without an account.',
  },
];

export interface AppScreenshotItem {
  readonly id: string;
  readonly slug: string;
  readonly theme: 'dark' | 'light';
  readonly caption: string;
  readonly alt: string;
  readonly width: 1080;
  readonly height: 2256;
}

export const APP_SCREENSHOTS: readonly AppScreenshotItem[] = [
  {
    id: '01',
    slug: '01-sign-in',
    theme: 'dark',
    caption: 'Private Cloud Gate',
    alt: 'Sthiti sign-in screen on Android showing optional Google cloud backup next to offline-first local mode in Obsidian Dark.',
    width: 1080,
    height: 2256,
  },
  {
    id: '02',
    slug: '02-overview-dark',
    theme: 'dark',
    caption: 'Overview & Net Worth',
    alt: 'Sthiti Overview screen in Obsidian Dark displaying net worth, cashflow totals, and recent transactions.',
    width: 1080,
    height: 2256,
  },
  {
    id: '03',
    slug: '03-quick-entry-dark',
    theme: 'dark',
    caption: '4x4 Glass Keypad',
    alt: 'Sthiti Quick Entry screen in Obsidian Dark with the 4x4 arithmetic keypad, entry mode tabs, and one-tap templates.',
    width: 1080,
    height: 2256,
  },
  {
    id: '04',
    slug: '04-ledger-dark',
    theme: 'dark',
    caption: 'Filterable Ledger',
    alt: 'Sthiti Ledger screen in Obsidian Dark listing dated transactions with search and filter controls.',
    width: 1080,
    height: 2256,
  },
  {
    id: '05',
    slug: '05-plan-insights-dark',
    theme: 'dark',
    caption: 'Net Worth History',
    alt: 'Sthiti Plan insights screen in Obsidian Dark tracking net worth history across recent periods.',
    width: 1080,
    height: 2256,
  },
  {
    id: '06',
    slug: '06-plan-charts-dark',
    theme: 'dark',
    caption: 'Burn-Rate & Cashflow',
    alt: 'Sthiti Plan charts screen in Obsidian Dark comparing burn rate, cashflow, and category spending.',
    width: 1080,
    height: 2256,
  },
  {
    id: '07',
    slug: '07-plan-budgets-dark',
    theme: 'dark',
    caption: 'Layered Cycle Budgets',
    alt: 'Sthiti Plan budgets screen in Obsidian Dark showing layered daily, weekly, and monthly budget progress bars.',
    width: 1080,
    height: 2256,
  },
  {
    id: '08',
    slug: '08-plan-goals-dark',
    theme: 'dark',
    caption: 'Savings Goal Rings',
    alt: 'Sthiti Plan goals screen in Obsidian Dark displaying savings goal progress rings and target amounts.',
    width: 1080,
    height: 2256,
  },
  {
    id: '09',
    slug: '09-vault-dark',
    theme: 'dark',
    caption: 'Vault & App Lock',
    alt: 'Sthiti Vault screen in Obsidian Dark with biometric app lock, screen security, export, and backup controls.',
    width: 1080,
    height: 2256,
  },
  {
    id: '10',
    slug: '10-overview-light',
    theme: 'light',
    caption: 'Overview · Paper',
    alt: 'Sthiti Overview screen in Paper Light displaying net worth, cashflow totals, and recent transactions.',
    width: 1080,
    height: 2256,
  },
  {
    id: '11',
    slug: '11-quick-entry-light',
    theme: 'light',
    caption: 'Quick Entry · Paper',
    alt: 'Sthiti Quick Entry screen in Paper Light with the 4x4 arithmetic keypad and category selectors.',
    width: 1080,
    height: 2256,
  },
  {
    id: '12',
    slug: '12-ledger-light',
    theme: 'light',
    caption: 'Ledger · Paper',
    alt: 'Sthiti Ledger screen in Paper Light listing grouped income, expense, and transfer entries.',
    width: 1080,
    height: 2256,
  },
  {
    id: '13',
    slug: '13-plan-insights-light',
    theme: 'light',
    caption: 'Insights · Paper',
    alt: 'Sthiti Plan insights screen in Paper Light showing net worth trend lines and spending summaries.',
    width: 1080,
    height: 2256,
  },
];

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly linkRoute?: '/privacy' | '/delete-account';
  readonly linkLabel?: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'offline-mode',
    question: 'Does Sthiti work without an internet connection?',
    answer:
      'Yes. Your accounts, transactions, budgets, goals, debts, and receipt photos are stored locally in an on-device Room SQLite database running in WAL mode. You can log entries, review charts, and export files offline. An internet connection is needed only if you turn on optional Google cloud backups.',
  },
  {
    id: 'fx-rates',
    question: 'How do offline currency rates work across the ten currencies?',
    answer:
      'Sthiti ships with built-in exchange rates for BDT, USD, EUR, GBP, INR, CAD, AUD, JPY, SGD, and AED so conversions and cross-currency transfers work offline. You can edit any exchange rate manually in Vault whenever you want to match your bank or card rate.',
  },
  {
    id: 'cloud-backups',
    question: 'What is stored in Google cloud backups, and where?',
    answer:
      'When you sign in with Google, Sthiti can store up to 10 rolling gzip-compressed JSON ledger snapshots (each 900 KiB or smaller, verified with a SHA-256 checksum) in Cloud Firestore region asia-south1 under /users/{uid}/backups/{backupId}. Receipt photos stay inside local app storage and are never uploaded.',
    linkRoute: '/privacy',
    linkLabel: 'Read the full privacy policy',
  },
  {
    id: 'biometric-lock',
    question: 'How does the biometric lock protect my ledger?',
    answer:
      'App Lock delegates authentication to Android BiometricPrompt and your device screen lock. Sthiti never reads, receives, or stores raw fingerprint or face data. While active, FLAG_SECURE blocks screenshots and hides ledger details from the Android recent-apps switcher.',
  },
  {
    id: 'export-portability',
    question: 'Can I export or move my data out of Sthiti?',
    answer:
      'Yes. From Vault, you can export your full ledger offline as structured JSON or RFC-4180 CSV and re-import it later without signing in to a cloud account. You keep full control over where those backup files are stored.',
  },
  {
    id: 'account-deletion',
    question: 'How do I delete my account and cloud backups?',
    answer:
      'Inside Sthiti, open Vault, go to Backup and Export, select Cloud Backup, tap Delete Account and Cloud Data, and confirm by re-authenticating with Google. Your Firebase account and every Firestore snapshot are deleted right away. If you uninstalled the app, email iktidarsanglap01@gmail.com from the signed-in Google account and we will remove it within 7 days.',
    linkRoute: '/delete-account',
    linkLabel: 'View full account deletion steps',
  },
];
