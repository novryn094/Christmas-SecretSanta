import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { AchievementsPanel } from "@/features/user-profile/components/achievements-panel";
import { ActivityOverview, RecentActivity } from "@/features/user-profile/components/activity-panels";
import { LevelPanel, WishlistPanel } from "@/features/user-profile/components/profile-cards";
import { ProfileHero } from "@/features/user-profile/components/profile-hero";
import { SharePanel } from "@/features/user-profile/components/share-panel";
import { getProfilePage } from "@/features/user-profile/queries";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = { title: "My Profile" };

async function Profile() {
  const data = await getProfilePage();
  if (!data) redirect(`${ROUTES.signIn}?next=${encodeURIComponent(ROUTES.profile)}`);

  return (
    <div className="space-y-5">
      <ProfileHero data={data} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-2">
        <ActivityOverview counts={data.counts} />
        <AchievementsPanel achievements={data.achievements} />
        <RecentActivity items={data.recent} now={data.now} />
        <WishlistPanel gifts={data.wishlist} total={data.wishlistTotal} />
        <LevelPanel points={data.points} />
        <SharePanel />
      </div>
      {data.source === "sample" && (
        <p className="rounded-xl bg-amber-50 px-4 py-2 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-900">
          This is a preview with sample data because Supabase isn&apos;t connected yet. Sign-in is skipped for dashboard pages
          in development until it is.
        </p>
      )}
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div aria-hidden className="space-y-5">
      <div className="h-64 animate-pulse rounded-3xl bg-white/60 dark:bg-white/10" />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-48 animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />
        ))}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <Profile />
    </Suspense>
  );
}
