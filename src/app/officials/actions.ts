"use server";

import { revalidatePath } from "next/cache";
import { createSessionClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/admin/staff";

export async function acceptUndertaking(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (formData.get("agree") !== "on") return { ok: false, message: "Tick the box to accept the undertaking." };
  const supabase = await createSessionClient();
  const { error } = await supabase.rpc("accept_official_undertaking", { p_version: String(formData.get("version") ?? "") });
  if (error) return { ok: false, message: error.message.includes("updated") || error.message.includes("Only officials") ? error.message : "It could not be saved. Please try again." };
  revalidatePath("/", "layout");
  return { ok: true, message: "Thank you. Your undertaking is recorded." };
}
