import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import type { AppRoute } from '@/components/Header';

interface PrivacyPolicyViewProps {
  onNavigate: (route: AppRoute) => void;
}

export function PrivacyPolicyView({ onNavigate }: PrivacyPolicyViewProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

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
        Privacy Policy
      </h1>
      <p className="mt-3 border-b border-(--hairline) pb-6 text-sm text-(--ink-secondary)">
        App: {siteConfig.appName} ({siteConfig.packageId}) | Developer:{' '}
        {siteConfig.developerName} | Version: {siteConfig.appVersion} | Last
        updated: {siteConfig.privacyPolicyUpdated}
      </p>

      <p className="mt-8 text-base leading-relaxed text-(--ink-primary) sm:text-[17px]">
        Sthiti is an offline Android money ledger developed by Ekteder. You can
        use the app without creating an account. This policy explains what data
        stays on your phone, what data moves when you turn on optional cloud
        backup, and what controls you have over both.
      </p>

      <div className="mt-10 space-y-10">
        <section aria-labelledby="pp-1">
          <h2 id="pp-1" className="text-xl font-semibold text-(--ink-primary)">
            1. Data stored on your device
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            All accounts, categories, transactions, budgets, recurring rules,
            and exchange rates are stored locally in a Room SQLite database with
            Write-Ahead Logging. App settings stay in Jetpack DataStore. Receipt
            photos are saved as JPEG files inside the app&apos;s private{' '}
            <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[13px] text-(--ink-primary)">
              filesDir/receipts/
            </code>{' '}
            directory and never upload to Cloud Firestore.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            Sthiti sets{' '}
            <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[13px] text-(--ink-primary)">
              android:allowBackup=&quot;false&quot;
            </code>{' '}
            in its Android manifest, so Android system auto-backup does not copy
            your local database or receipt files to external storage
            automatically.
          </p>
        </section>

        <section aria-labelledby="pp-2">
          <h2 id="pp-2" className="text-xl font-semibold text-(--ink-primary)">
            2. Security controls
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            App lock uses Android BiometricPrompt handled by the operating
            system. Sthiti receives only a pass or fail unlock result and never
            accesses raw fingerprint, face, or credential data.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            An optional screen security toggle applies Android{' '}
            <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[13px] text-(--ink-primary)">
              FLAG_SECURE
            </code>{' '}
            to block screenshots and screen previews in the app switcher.
          </p>
        </section>

        <section aria-labelledby="pp-3">
          <h2 id="pp-3" className="text-xl font-semibold text-(--ink-primary)">
            3. Optional Google cloud backup
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            Cloud backup is turned off by default. If you choose to sign in with
            Google via Android Credential Manager and Firebase Authentication,
            Sthiti receives your Google account ID (Firebase UID), display name,
            and email address to identify your backup folder. Review
            Google&apos;s handling of account and infrastructure services in the{' '}
            <a
              href={siteConfig.googlePrivacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--accent-income) underline underline-offset-4 hover:opacity-85"
            >
              Google Privacy Policy
            </a>
            .
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            Backup files are stored in Google Cloud Firestore in the{' '}
            <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[13px] text-(--ink-primary)">
              asia-south1
            </code>{' '}
            region under{' '}
            <code className="break-all rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[13px] text-(--ink-primary)">
              /users/{'{uid}'}/backups/{'{backupId}'}
            </code>
            . Firestore security rules limit read and write access to your
            authenticated UID. Each account keeps up to 10 rolling
            gzip-compressed JSON snapshots (900 KiB or smaller each) verified
            with a SHA-256 checksum. Data transfers over HTTPS/TLS in transit
            and uses Google Cloud encryption at rest. Receipt photos are
            excluded from cloud backups.
          </p>
        </section>

        <section aria-labelledby="pp-4">
          <h2 id="pp-4" className="text-xl font-semibold text-(--ink-primary)">
            4. Android permissions
          </h2>
          <div className="compliance-table-wrap mt-4 overflow-hidden rounded-xl border border-(--hairline) bg-(--bg-surface)">
            <table className="compliance-table w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-(--bg-elevated) text-xs uppercase tracking-[0.06em] text-(--ink-secondary)">
                  <th scope="col" className="border-b border-(--hairline) px-4 py-3 font-semibold">
                    Permission
                  </th>
                  <th scope="col" className="border-b border-(--hairline) px-4 py-3 font-semibold">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody className="text-(--ink-secondary)">
                <tr className="border-b border-(--hairline)">
                  <td data-label="Permission" className="w-[34%] px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[12px]">
                      INTERNET
                    </code>
                  </td>
                  <td data-label="Purpose" className="px-4 py-3.5 align-top">
                    Used only when you opt in to Google Sign-In, Firebase Auth,
                    and Cloud Firestore backup or account deletion.
                  </td>
                </tr>
                <tr className="border-b border-(--hairline)">
                  <td data-label="Permission" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[12px]">
                      ACCESS_NETWORK_STATE
                    </code>
                  </td>
                  <td data-label="Purpose" className="px-4 py-3.5 align-top">
                    Checks network connectivity before attempting a manual or
                    scheduled cloud backup.
                  </td>
                </tr>
                <tr className="border-b border-(--hairline)">
                  <td data-label="Permission" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[12px]">
                      USE_BIOMETRIC
                    </code>
                  </td>
                  <td data-label="Purpose" className="px-4 py-3.5 align-top">
                    Connects the optional app lock to the Android
                    BiometricPrompt screen.
                  </td>
                </tr>
                <tr>
                  <td data-label="Permission" className="px-4 py-3.5 align-top font-medium text-(--ink-primary)">
                    System picker or camera intent
                  </td>
                  <td data-label="Purpose" className="px-4 py-3.5 align-top">
                    Invoked only when you tap to attach a receipt photo. Sthiti
                    stores the resulting file locally in{' '}
                    <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[12px] text-(--ink-primary)">
                      filesDir/receipts/
                    </code>
                    .
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="pp-5">
          <h2 id="pp-5" className="text-xl font-semibold text-(--ink-primary)">
            5. Ads, analytics, and future monetization
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            Sthiti v1.0 contains no ads, no third-party analytics SDKs, and no
            data-selling or advertising tracker integrations. If future versions
            introduce monetization or optional paid features, this policy will
            be updated before those changes ship.
          </p>
        </section>

        <section aria-labelledby="pp-6">
          <h2 id="pp-6" className="text-xl font-semibold text-(--ink-primary)">
            6. Data export and portability
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            You can export your complete ledger history as JSON or CSV directly
            from Sthiti at any time, with or without a cloud backup account.
          </p>
        </section>

        <section aria-labelledby="pp-7">
          <h2 id="pp-7" className="text-xl font-semibold text-(--ink-primary)">
            7. Children&apos;s privacy
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            Sthiti is intended for general audiences aged 13 and older. Ekteder
            does not knowingly collect personal information from children under
            13. If you believe a child under 13 has created a cloud backup
            account, contact{' '}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="text-(--accent-income) underline underline-offset-4 hover:opacity-85"
            >
              {siteConfig.supportEmail}
            </a>{' '}
            so the account and backup documents can be removed.
          </p>
        </section>

        <section aria-labelledby="pp-8">
          <h2 id="pp-8" className="text-xl font-semibold text-(--ink-primary)">
            8. Account and data deletion
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-(--ink-secondary)">
            You can permanently delete your Firebase account and all Cloud
            Firestore backups inside the app or by emailing support. Full
            instructions are published at{' '}
            <a
              href="/delete-account"
              onClick={(e) => handleLink(e, '/delete-account')}
              className="break-all text-(--accent-income) underline underline-offset-4 hover:opacity-85"
            >
              {siteConfig.siteUrl}/delete-account
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="pp-9">
          <h2 id="pp-9" className="text-xl font-semibold text-(--ink-primary)">
            9. Contact
          </h2>
          <ul className="mt-4 space-y-2 rounded-xl border border-(--hairline) bg-(--bg-surface) p-5 text-[15px] text-(--ink-secondary)">
            <li>
              <strong className="font-medium text-(--ink-primary)">
                Developer:
              </strong>{' '}
              {siteConfig.developerName}
            </li>
            <li>
              <strong className="font-medium text-(--ink-primary)">
                Support email:
              </strong>{' '}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-(--accent-income) underline underline-offset-4 hover:opacity-85"
              >
                {siteConfig.supportEmail}
              </a>
            </li>
            <li>
              <strong className="font-medium text-(--ink-primary)">
                Package:
              </strong>{' '}
              <code className="rounded border border-(--hairline) bg-(--bg-elevated) px-1.5 py-0.5 font-mono text-[13px] text-(--ink-primary)">
                {siteConfig.packageId}
              </code>
            </li>
            <li>
              <strong className="font-medium text-(--ink-primary)">
                Website:
              </strong>{' '}
              <a
                href={siteConfig.siteUrl}
                onClick={(e) => handleLink(e, '/')}
                className="text-(--accent-income) underline underline-offset-4 hover:opacity-85"
              >
                {siteConfig.siteUrl}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
