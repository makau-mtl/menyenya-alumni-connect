import type { Metadata } from "next";
import { getMember } from "@/lib/members/session";
import { getStaff } from "@/lib/admin/staff";
import Link from "next/link";
import { getOfficialStatus, needsSetup } from "@/lib/admin/official-status";
import { MemberNav, type MemberTab } from "@/components/member/member-nav";
import { Toaster } from "@/components/shadcn/sonner";

export const metadata: Metadata = { title: { default: "My account", template: "%s | My account" }, robots: { index: false } };
export const dynamic = "force-dynamic";

// Members use the platform inside the website: the site header and footer stay, with these tabs underneath.
export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  const [member, official] = await Promise.all([getMember(), getOfficialStatus()]);
  let tabs: MemberTab[] = [];
  if (member?.registered && member.membershipStatus !== "terminated") {
    // "Confirm members" shows only for people set up as confirmers (Settings), with a count of who is waiting.
    const [{ data: confirmer }, { data: waiting }, staff] = await Promise.all([
      member.supabase.rpc("is_confirmer"),
      member.supabase.rpc("confirmations_waiting"),
      getStaff(),
    ]);
    const confirm = (waiting as unknown[] | null)?.length ?? 0;
    tabs = [
      { href: "/app", label: "Dashboard", short: "Home", icon: "dashboard" },
      { href: "/app/directory", label: "Member directory", short: "Directory", icon: "directory" },
      { href: "/app/opportunities", label: "Opportunities", short: "Work", icon: "opportunities" },
      { href: "/app/meetups", label: "Meet-ups", short: "Meet up", icon: "meetups", phone: false },
      { href: "/app/memories", label: "Memories", short: "Memories", icon: "memories" },
      { href: "/app/profile", label: "My profile", short: "Profile", icon: "profile" },
      ...(confirmer ? [{ href: "/app/confirm", label: "Confirm members", short: "Confirm", icon: "confirm" as const, badge: confirm || undefined, phone: false }] : []),
      ...(staff && (staff.isAdmin || staff.isFinance || staff.canEditNews || staff.isVerifier || staff.canManageShop || staff.canEditSchool || staff.canHandleCases || staff.canEditStories || staff.canManageReports || staff.canEditImpact)
        ? [{ href: "/admin", label: "Admin area", short: "Admin", icon: "admin" as const, phone: false }]
        : []),
    ];
  }
  return (
    <>
      {tabs.length > 0 && <MemberNav tabs={tabs} />}
      <div className={`section pt-6 md:pb-16 md:pt-10 ${tabs.length ? "pb-28" : "pb-16"}`}>
        {needsSetup(official) && (
          <p className="mb-6 rounded-md bg-gold-tint p-4">
            <strong>You have an official role.</strong> It works once you finish setting up your official account.{" "}
            <Link href="/officials/setup?next=/admin" className="font-semibold underline">Set it up now</Link>
          </p>
        )}
        {children}
      </div>
      <Toaster position="top-center" richColors />
    </>
  );
}
