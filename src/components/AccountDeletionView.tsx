import { ArrowLeft, Check, Copy } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { useClipboard } from '@/hooks/useClipboard';
import type { AppRoute } from '@/components/Header';

interface AccountDeletionViewProps {
  onNavigate: (route: AppRoute) => void;
}

const DELETION_SUBJECT = 'Sthiti Account Deletion (com.tapstudio.sthiti)';

export function AccountDeletionView({ onNavigate }: AccountDeletionViewProps) {
  const { copiedKey, copy } = useClipboard();

  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  const mailtoHref = `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(DELETION_SUBJECT)}`;

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-6 lg:py-20">
      <a
        href="/"
        onClick={(e) => handleLink(e, '/')}
        className="mb-8 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-(--ink-secondary) transition-colors hover:text-(--ink-primary)"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Sthiti home</span>
      </a>

      <h1 className="text-3xl font-semibold tracking-[-0.025em] text-(--ink-primary) sm:text-4xl">
        Delete Account and Cloud Data
      </h1>
      <p className="mt-3 border-b border-(--hairline) pb-6 text-sm text-(--ink-secondary)">
        App: {siteConfig.appName} ({siteConfig.packageId}) | Developer:{' '}
        {siteConfig.developerName} | Last updated:{' '}
        {siteConfig.privacyPolicyUpdated}
      </p>

      <p className="mt-8 text-base leading-relaxed text-(--ink-primary) sm:text-[17px]">
        If you turned on optional Google cloud backup in Sthiti, you can delete
        your Firebase Authentication account and every stored Cloud Firestore
        backup snapshot inside the app or by sending an email request.
      </p>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="da-in-app">
          <h2 id="da-in-app" className="text-xl font-semibold text-(--ink-primary)">
            Delete directly inside Sthiti
          </h2>
          <div className="mt-4 rounded-xl border border-(--hairline) bg-(--bg-surface) p-5 sm:p-6">
            <ol className="list-decimal space-y-2.5 pl-5 text-[15px] leading-relaxed text-(--ink-primary)">
              <li>Open Sthiti on your Android device.</li>
              <li>Go to the Vault tab.</li>
              <li>Open Backup &amp; Export.</li>
              <li>Select Cloud Backup.</li>
              <li>Tap &quot;Delete Account &amp; Cloud Data&quot;.</li>
              <li>
                Confirm the prompt and re-authenticate with Google when asked.
              </li>
            </ol>
          </div>
          <p className="mt-3 rounded-r-lg border-l-[3px] border-(--accent) bg-(--bg-surface) px-4 py-3 text-sm leading-relaxed text-(--ink-secondary)">
            Re-authentication is required by Firebase to verify account
            ownership before permanently removing your UID and backup records.
          </p>
        </section>

        <section aria-labelledby="da-email">
          <h2 id="da-email" className="text-xl font-semibold text-(--ink-primary)">
            Request deletion by email
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            If you no longer have access to the app or device, send a deletion
            request from the Google email address linked to your Sthiti cloud
            backup:
          </p>

          <div className="mt-4 space-y-4 rounded-xl border border-(--hairline) bg-(--bg-surface) p-5 sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm">
                <span className="font-medium text-(--ink-primary)">
                  Email address:{' '}
                </span>
                <a
                  href={mailtoHref}
                  className="break-all text-(--accent-income) underline underline-offset-4 hover:opacity-85"
                >
                  {siteConfig.supportEmail}
                </a>
              </div>
              <button
                type="button"
                onClick={() => void copy(siteConfig.supportEmail, 'email')}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-(--control-border) bg-(--bg-elevated) px-3.5 text-xs font-medium text-(--ink-primary) transition-colors hover:border-(--ink-primary) active:scale-[0.98]"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-(--accent-income)" aria-hidden="true" />
                    <span>Email address copied.</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col gap-2 border-t border-(--hairline) pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm">
                <span className="font-medium text-(--ink-primary)">
                  Required subject line:{' '}
                </span>
                <code className="break-all rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[13px] text-(--ink-primary)">
                  {DELETION_SUBJECT}
                </code>
              </div>
              <button
                type="button"
                onClick={() => void copy(DELETION_SUBJECT, 'subject')}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-(--control-border) bg-(--bg-elevated) px-3.5 text-xs font-medium text-(--ink-primary) transition-colors hover:border-(--ink-primary) active:scale-[0.98]"
              >
                {copiedKey === 'subject' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-(--accent-income)" aria-hidden="true" />
                    <span>Subject line copied.</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy subject line</span>
                  </>
                )}
              </button>
            </div>

            <p className="border-t border-(--hairline) pt-4 text-sm text-(--ink-secondary)">
              <strong className="font-medium text-(--ink-primary)">
                Processing time:
              </strong>{' '}
              Email requests are processed within 7 days after confirming
              account ownership.
            </p>

            <div role="status" aria-live="polite" className="sr-only">
              {copiedKey === 'email'
                ? 'Email address copied.'
                : copiedKey === 'subject'
                  ? 'Subject line copied.'
                  : ''}
            </div>
          </div>
        </section>

        <section aria-labelledby="da-table">
          <h2 id="da-table" className="text-xl font-semibold text-(--ink-primary)">
            What gets deleted and what stays on your phone
          </h2>
          <div className="compliance-table-wrap mt-4 overflow-hidden rounded-xl border border-(--hairline) bg-(--bg-surface)">
            <table className="compliance-table w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-(--bg-elevated) text-xs uppercase tracking-[0.06em] text-(--ink-secondary)">
                  <th scope="col" className="border-b border-(--hairline) px-4 py-3 font-semibold">
                    Data category
                  </th>
                  <th scope="col" className="border-b border-(--hairline) px-4 py-3 font-semibold">
                    Location
                  </th>
                  <th scope="col" className="border-b border-(--hairline) px-4 py-3 font-semibold">
                    Action on deletion
                  </th>
                  <th scope="col" className="border-b border-(--hairline) px-4 py-3 font-semibold">
                    Retained after deletion
                  </th>
                </tr>
              </thead>
              <tbody className="text-(--ink-secondary)">
                <tr className="border-b border-(--hairline)">
                  <td data-label="Data category" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    Cloud backup snapshots
                  </td>
                  <td data-label="Location" className="px-4 py-3.5 align-top">
                    Cloud Firestore (
                    <code className="break-all rounded border border-(--hairline) bg-(--bg-elevated) px-1 py-0.5 font-mono text-[12px] text-(--ink-primary)">
                      /users/{'{uid}'}/backups/*
                    </code>
                    ,{' '}
                    <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1 py-0.5 font-mono text-[12px] text-(--ink-primary)">
                      asia-south1
                    </code>
                    )
                  </td>
                  <td data-label="Action on deletion" className="px-4 py-3.5 align-top">
                    Deleted permanently (up to 10 rolling gzip-compressed JSON
                    snapshots and SHA-256 metadata).
                  </td>
                  <td data-label="Retained after deletion" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    None
                  </td>
                </tr>
                <tr className="border-b border-(--hairline)">
                  <td data-label="Data category" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    Authentication record
                  </td>
                  <td data-label="Location" className="px-4 py-3.5 align-top">
                    Firebase Auth
                  </td>
                  <td data-label="Action on deletion" className="px-4 py-3.5 align-top">
                    Account UID, display name, and email record removed
                    permanently.
                  </td>
                  <td data-label="Retained after deletion" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    None
                  </td>
                </tr>
                <tr className="border-b border-(--hairline)">
                  <td data-label="Data category" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    Local ledger and receipts
                  </td>
                  <td data-label="Location" className="px-4 py-3.5 align-top">
                    On-device Room SQLite WAL DB, Jetpack DataStore, and{' '}
                    <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1 py-0.5 font-mono text-[12px] text-(--ink-primary)">
                      filesDir/receipts/
                    </code>
                  </td>
                  <td data-label="Action on deletion" className="px-4 py-3.5 align-top">
                    Not touched by cloud deletion. To erase local data, clear
                    app storage in Android Settings or uninstall Sthiti.
                  </td>
                  <td data-label="Retained after deletion" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    None once cleared or uninstalled
                  </td>
                </tr>
                <tr>
                  <td data-label="Data category" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    Financial ledger copies
                  </td>
                  <td data-label="Location" className="px-4 py-3.5 align-top">
                    Developer servers
                  </td>
                  <td data-label="Action on deletion" className="px-4 py-3.5 align-top">
                    Sthiti keeps no separate copy of your transactions outside
                    your encrypted Firestore path.
                  </td>
                  <td data-label="Retained after deletion" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    Zero retained financial ledger data
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="da-warning">
          <h2 id="da-warning" className="text-xl font-semibold text-(--ink-primary)">
            Before you delete
          </h2>
          <p className="mt-3 rounded-lg border border-(--hairline) border-l-[3px] border-l-(--accent-warning) bg-(--bg-surface) px-4 py-3.5 text-[15px] leading-relaxed text-(--ink-secondary)">
            Account deletion cannot be undone. If you want a personal copy of
            your records, export your ledger to JSON or CSV inside Vault &gt;
            Backup &amp; Export before deleting your account or clearing app
            storage.
          </p>
        </section>

        <section aria-labelledby="da-links">
          <h2 id="da-links" className="text-xl font-semibold text-(--ink-primary)">
            Related links
          </h2>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="inline-flex min-h-[44px] items-center text-(--accent-income) underline underline-offset-4 hover:opacity-85"
            >
              Privacy Policy
            </a>
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex min-h-[44px] items-center text-(--accent-income) underline underline-offset-4 hover:opacity-85"
            >
              Back to Sthiti home
            </a>
            <a
              href={siteConfig.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-(--accent-income) underline underline-offset-4 hover:opacity-85"
            >
              Google Play listing
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}
