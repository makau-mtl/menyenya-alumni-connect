import type { Metadata } from "next";
import { getStaff } from "@/lib/admin/staff";
import { FeeSettingsForm, MemberSettingsForm, OfficialsSecurity, type FeeSettings, type OfficialRow } from "@/components/admin/settings-forms";
import { getOfficialStatus } from "@/lib/admin/official-status";
import { PageHeader, Panel } from "@/components/portal/page-parts";
import { PickList } from "@/components/admin/pick-list";

export const metadata: Metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const staff = await getStaff();
  if (!staff?.isAdmin) return <p>Only administrators can change settings.</p>;
  const [{ data }, { data: streams }, { data: dorms }, { data: cats }, { data: placesLeft }, { data: officials, error: officialsError }, myStatus] = await Promise.all([
    staff.supabase.from("module_settings").select("module_key, enabled, config"),
    staff.supabase.from("school_streams").select("id, name, status").order("status", { ascending: false }).order("name"),
    staff.supabase.from("school_dorms").select("id, name, status").order("status", { ascending: false }).order("name"),
    staff.supabase.from("member_categories").select("key, fee_amount, founding_contribution"),
    staff.supabase.rpc("founding_places_left"),
    staff.supabase.rpc("officials_security_overview"),
    getOfficialStatus(),
  ]);
  const officialRows: OfficialRow[] = ((officials ?? []) as { full_name: string; roles: string; undertaking_accepted_at: string | null; two_step_set_up: boolean }[])
    .map((o) => ({ name: o.full_name, roles: o.roles, undertakingAcceptedAt: o.undertaking_accepted_at, twoStep: o.two_step_set_up }));
  const get = (k: string) => data?.find((m) => m.module_key === k);
  const v = get("verification");
  const roles = (v?.config ?? {}) as { alumnus?: string[]; friend?: string[] };
  const feeModule = get("membership_fees");
  const fc = (feeModule?.config ?? {}) as { founding_cap?: number; founding_cap_raised?: boolean; renewal_opens?: string; grace_until?: string; voting_cutoff?: string };
  const cat = (k: string) => cats?.find((c) => c.key === k) as { fee_amount?: number; founding_contribution?: number } | undefined;
  const foundingCap = fc.founding_cap ?? 100;
  const feeSettings: FeeSettings = {
    feesOn: Boolean(feeModule?.enabled),
    fees: { alumnus: Number(cat("alumnus")?.fee_amount ?? 0), young: Number(cat("young")?.fee_amount ?? 0), life: Number(cat("life")?.fee_amount ?? 0), friend: Number(cat("friend")?.fee_amount ?? 0) },
    founding: { alumnus: Number(cat("alumnus")?.founding_contribution ?? 0), young: Number(cat("young")?.founding_contribution ?? 0) },
    foundingCap,
    foundingCapRaised: Boolean(fc.founding_cap_raised),
    foundingTaken: typeof placesLeft === "number" ? Math.max(0, foundingCap - placesLeft) : 0,
    renewalOpens: fc.renewal_opens ?? "10-01",
    graceUntil: fc.grace_until ?? "01-31",
    votingCutoff: fc.voting_cutoff ?? "2027-02-28",
  };
  return (
    <div className="flex flex-col gap-8">
      <PageHeader eyebrow="Administration" title="Settings" description="Membership settings. Changes take effect straight away and are recorded in the audit log." />
      {!officialsError && (
        <Panel className="max-w-4xl" title="Officials' security" description="Every official accepts the officials' undertaking before their role works. Two-step sign-in adds a code from an authenticator app after the password.">
          <OfficialsSecurity required={Boolean(get("officials_two_step")?.enabled)} officials={officialRows} signedInWithTwoStep={myStatus?.aal === "aal2"} />
        </Panel>
      )}
      <Panel className="max-w-4xl">
        <FeeSettingsForm s={feeSettings} />
      </Panel>
      <Panel className="max-w-4xl">
        <MemberSettingsForm
          verification={Boolean(v?.enabled)}
          roles={{ alumnus: roles.alumnus ?? [], friend: roles.friend ?? [] }}
          rejoinDays={Number((get("membership_exit")?.config as { rejoin_days?: number } | null)?.rejoin_days ?? 30)}
        />
      </Panel>
      <Panel className="max-w-4xl" title="Streams and dormitories" description="The choices members see under My Menyenya in their profile. Hidden ones stay on the cards of members who chose them, but new members can't pick them.">
        <div className="grid gap-8 md:grid-cols-2">
          <PickList kind="dorm" label="Dormitories" items={dorms ?? []} />
          <PickList kind="stream" label="Streams" items={streams ?? []} />
        </div>
      </Panel>
    </div>
  );
}
