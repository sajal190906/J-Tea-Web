import type { Metadata } from "next";
import { Suspense } from "react";
import { ProfileDeepLinkCard } from "@/components/download/ProfileDeepLinkCard";
import { getSiteUrl } from "@/lib/url";

interface UserProfilePageProps {
  params: Promise<{ username: string }>;
}

function sanitizeUsername(raw: string): string {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    decoded = raw;
  }
  const cleaned = decoded
    .replace(/^@+/, "")
    .replace(/[^a-zA-Z0-9._-]/g, "")
    .slice(0, 40);
  return cleaned || "student";
}

export async function generateMetadata({
  params,
}: UserProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  const handle = sanitizeUsername(username);
  const title = `View @${handle} on J-Tea`;
  const description = `Open @${handle}'s verified JIIT campus profile, badges, and Skill Swap card on the J-Tea Android app.`;
  const canonicalPath = `/u/${encodeURIComponent(handle)}`;

  return {
    title: `@${handle}`,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "profile",
      url: canonicalPath,
      username: handle,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

async function ResolvedProfileFallback({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const handle = sanitizeUsername(username);
  const appLinkUrl = `${getSiteUrl()}/u/${encodeURIComponent(handle)}`;

  return <ProfileDeepLinkCard username={handle} appLinkUrl={appLinkUrl} />;
}

export default function UserProfilePage({ params }: UserProfilePageProps) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <Suspense
        fallback={
          <div
            aria-busy="true"
            className="mx-auto h-96 max-w-xl animate-pulse rounded-3xl border border-border bg-card"
          />
        }
      >
        <ResolvedProfileFallback params={params} />
      </Suspense>
    </section>
  );
}
