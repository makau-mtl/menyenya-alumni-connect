import "server-only";
import { createPublicClient } from "@/lib/supabase/server";

// Pick lists for registration and the profile. All are public reference data.

export type Category = {
  key: string;
  name: string;
  description: string;
  isAlumni: boolean;
  canVote: boolean;
  feeAmount: number;
  feeType: "none" | "one_off" | "annual";
  foundingContribution: number;
  maxYearsSinceLeaving: number | null;
};

export type PickLists = {
  counties: { name: string; region: string }[];
  regions: { name: string; description: string | null }[];
  /** Categories open for registration now (Associate and Honorary open after the AGM). */
  categories: Category[];
  foundingPlacesLeft: number;
  years: number[];
  feesOn: boolean;
  registrationOpen: boolean;
};

export async function getPickLists(): Promise<PickLists> {
  const db = createPublicClient();
  const [counties, regions, cohorts, categories, modules, founding] = await Promise.all([
    db.from("counties").select("name, sort_order, clusters(name)").eq("active", true).order("sort_order"),
    db.from("clusters").select("name, description").eq("active", true).order("sort_order"),
    db.from("cohorts").select("year_left").order("year_left", { ascending: false }),
    db
      .from("member_categories")
      .select("key, name, description, is_alumni, can_vote, fee_amount, fee_type, founding_contribution, max_years_since_leaving")
      .eq("active", true)
      .order("sort_order"),
    db.from("module_settings").select("module_key, enabled"),
    db.rpc("founding_places_left"),
  ]);
  const enabled = (key: string) => Boolean(modules.data?.find((m) => m.module_key === key)?.enabled);
  // Before the categories migration reaches the database (preview builds), fall back to the old columns.
  let categoryRows = (categories.data ?? []) as Record<string, unknown>[];
  if (categories.error?.code === "42703") {
    const old = await db.from("member_categories").select("key, name, description, fee_amount, fee_type").eq("active", true).order("sort_order");
    categoryRows = ((old.data ?? []) as Record<string, unknown>[]).map((c) => ({ ...c, is_alumni: c.key === "alumnus", can_vote: c.key === "alumnus" }));
  }
  return {
    counties: ((counties.data ?? []) as unknown as { name: string; clusters: { name: string } | null }[]).map((c) => ({
      name: c.name,
      region: c.clusters?.name ?? "",
    })),
    regions: regions.data ?? [],
    categories: categoryRows.map((c) => ({
      key: String(c.key),
      name: String(c.name),
      description: String(c.description ?? ""),
      isAlumni: Boolean(c.is_alumni),
      canVote: Boolean(c.can_vote),
      feeAmount: Number(c.fee_amount ?? 0),
      feeType: (c.fee_type as Category["feeType"]) ?? "none",
      foundingContribution: Number(c.founding_contribution ?? 0),
      maxYearsSinceLeaving: c.max_years_since_leaving == null ? null : Number(c.max_years_since_leaving),
    })),
    // Before the migration reaches the live database (preview builds), this simply reads as no data.
    foundingPlacesLeft: typeof founding.data === "number" ? founding.data : 0,
    years: (cohorts.data ?? []).map((c) => c.year_left).filter((y) => y <= new Date().getFullYear()),
    feesOn: enabled("membership_fees"),
    registrationOpen: enabled("registration"),
  };
}

export async function getInvite(token: string | undefined) {
  if (!token || !/^[\w-]{6,40}$/.test(token)) return null;
  const { data } = await createPublicClient().rpc("invite_info", { p_token: token });
  const row = (data as { label: string; year_left: number | null; tester?: boolean }[] | null)?.[0];
  return row ? { token, label: row.label, yearLeft: row.year_left, tester: row.tester === true } : null;
}
