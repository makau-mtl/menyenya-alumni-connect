import "server-only";
import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";

export type OfficialStatus = {
  isOfficial: boolean;
  roles: string[];
  undertakingVersion: string;
  undertakingAccepted: boolean;
  twoStepRequired: boolean;
  aal: "aal1" | "aal2";
};

/** What a signed-in official still has to do before their role works. Null if not signed in, or
 *  if the database doesn't have these checks yet (a preview built before the migration). */
export const getOfficialStatus = cache(async (): Promise<OfficialStatus | null> => {
  if (!isSupabaseConfigured) return null;
  const supabase = await createSessionClient();
  const { data, error } = await supabase.rpc("my_official_status");
  if (error || !data) return null;
  const s = data as { is_official: boolean; roles: string[]; undertaking_version: string; undertaking_accepted: boolean; two_step_required: boolean; aal: string };
  return {
    isOfficial: s.is_official,
    roles: s.roles ?? [],
    undertakingVersion: s.undertaking_version,
    undertakingAccepted: s.undertaking_accepted,
    twoStepRequired: s.two_step_required,
    aal: s.aal === "aal2" ? "aal2" : "aal1",
  };
});

/** True when an official must visit /officials/setup before their role works. */
export function needsSetup(s: OfficialStatus | null): boolean {
  return Boolean(s?.isOfficial && (!s.undertakingAccepted || (s.twoStepRequired && s.aal !== "aal2")));
}
