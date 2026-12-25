import { ChevronDown, Download, MailCheck, Settings2 } from "lucide-react";

const INSTALL_GUIDE_STEPS = [
  {
    step: 1,
    title: "Download the J-Tea APK",
    icon: Download,
    body: 'Tap the "Download APK" button above on your phone—or scan the QR code from your desktop—to save the signed APK file to your device\'s Downloads folder.',
    tip: "Works on Android 7.0+ (API 24+). Keep at least 60 MB free for installation.",
  },
  {
    step: 2,
    title: 'Allow "Install unknown apps"',
    icon: Settings2,
    body: 'Tap the completed download notification (or open it from your Files app). When Android prompts you for permission, tap Settings and toggle on "Allow from this source" for your browser.',
    tip: "This is Android's standard permission for installing direct APKs distributed outside the Play Store.",
  },
  {
    step: 3,
    title: "Open J-Tea & Sign in with @mail.jiit.ac.in",
    icon: MailCheck,
    body: "Tap Install, open J-Tea once installation finishes, and sign in using your verified @mail.jiit.ac.in student email to unlock your profile, Academic & Badges leaderboard, Smart Campus Map, feed, and events.",
    tip: "Check your JIIT inbox (and spam folder) if your verification code takes more than a minute.",
  },
] as const;

export function InstallGuideAccordion() {
  return (
    <section
      aria-labelledby="install-guide-heading"
      className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2
            id="install-guide-heading"
            className="font-display text-xl font-bold tracking-tight text-foreground"
          >
            How to install an APK on Android
          </h2>
          <p className="mt-1 text-sm text-muted">
            Expand any step below for a quick walkthrough from download to{" "}
            <code className="rounded bg-surface px-1 py-0.5 font-mono text-xs text-foreground">
              @mail.jiit.ac.in
            </code>{" "}
            sign-in.
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {INSTALL_GUIDE_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <details
              key={item.step}
              open={item.step === 1}
              className="jtea-details rounded-xl border border-border bg-surface transition-colors open:border-brand/40"
            >
              <summary className="flex min-h-12 items-center gap-3 px-4 py-3.5 text-sm font-semibold text-foreground select-none hover:text-brand">
                <ChevronDown
                  className="jtea-chevron size-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                  {item.step}
                </span>
                <Icon
                  className="size-4 shrink-0 text-muted"
                  aria-hidden="true"
                />
                <span>{item.title}</span>
              </summary>

              <div className="border-t border-border/80 px-4 pt-3 pb-4 pl-12 text-sm leading-relaxed text-muted">
                <p>{item.body}</p>
                <p className="mt-2.5 rounded-lg border border-brand/20 bg-brand-soft/60 px-3 py-2 text-xs font-medium text-foreground">
                  <span className="font-semibold text-brand">Tip:</span>{" "}
                  {item.tip}
                </p>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
