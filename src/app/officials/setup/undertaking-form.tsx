"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { acceptUndertaking } from "@/app/officials/actions";
import { buttonClass } from "@/components/ui";

export function UndertakingForm({ version }: { version: string }) {
  const [state, action, pending] = useActionState(acceptUndertaking, null);
  const router = useRouter();
  useEffect(() => {
    if (state?.ok) router.refresh();
  }, [state, router]);
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="version" value={version} />
      <label className="flex items-start gap-3">
        <input type="checkbox" name="agree" required className="mt-1.5 size-4 accent-tea" />
        <span className="font-semibold">I have read this undertaking and I accept it</span>
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className={buttonClass("primary")}>{pending ? "Saving…" : "Accept and continue"}</button>
        {state?.message && <p role="status" className={`font-semibold ${state.ok ? "text-tea" : "text-alert"}`}>{state.message}</p>}
      </div>
    </form>
  );
}
