import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DraftNote } from "@/components/page-hero";
import { safeNext } from "@/lib/auth/providers";
import { getOfficialStatus } from "@/lib/admin/official-status";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";
import { undertakingClose, undertakingIntro, undertakingPoints, UNDERTAKING_VERSION } from "@/content/official-undertaking";
import { UndertakingForm } from "./undertaking-form";
import { TwoStep } from "./two-step";

export const metadata: Metadata = { title: "Set up your official account", robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ next?: string }> };

// Officials come here before their role works: first the undertaking, then two-step sign-in.
export default async function OfficialSetupPage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next, "/admin");
  if (!isSupabaseConfigured) redirect("/");
  const supabase = await createSessionClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims) redirect(`/login?next=${encodeURIComponent(`/officials/setup?next=${next}`)}`);
  const status = await getOfficialStatus();
  if (!status?.isOfficial) redirect("/app");

  const step: "undertaking" | "two-step" | "done" = !status.undertakingAccepted
    ? "undertaking"
    : status.aal !== "aal2"
      ? "two-step"
      : "done";

  return (
    <div className="section max-w-3xl pb-20 pt-12 lg:pt-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-ink-soft">For officials</p>
      <h1 className="mt-2 text-4xl font-bold">Set up your official account</h1>
      <p className="mt-3 text-lg text-ink-soft">
        You hold {status.roles.length === 1 ? "the role of" : "the roles of"} <strong>{status.roles.join(", ")}</strong>. Two short steps keep
        members&rsquo; information and the association&rsquo;s money safe.
      </p>
      <ol className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold">
        <li className={step === "undertaking" ? "text-tea" : "text-ink-soft"}>1. The officials&rsquo; undertaking {status.undertakingAccepted && "✓"}</li>
        <li className={step === "two-step" ? "text-tea" : "text-ink-soft"}>
          2. Two-step sign-in {status.aal === "aal2" ? "✓" : status.twoStepRequired ? "" : "(recommended)"}
        </li>
      </ol>

      {step === "undertaking" && (
        <section className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-bold">The officials&rsquo; undertaking</h2>
          <p className="mt-3">{undertakingIntro}</p>
          <ol className="mt-4 flex list-decimal flex-col gap-3 pl-5">
            {undertakingPoints.map((p) => (
              <li key={p.t}>
                <strong>{p.t}.</strong> {p.d}
              </li>
            ))}
          </ol>
          <p className="mt-4">{undertakingClose}</p>
          <div className="mt-6">
            <UndertakingForm version={status.undertakingVersion || UNDERTAKING_VERSION} />
          </div>
          <div className="mt-6">
            <DraftNote>Interim wording, to be reviewed by the legal adviser and approved by the committee.</DraftNote>
          </div>
        </section>
      )}

      {step === "two-step" && (
        <section className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Two-step sign-in</h2>
          <p className="mt-3">
            After your password, you&rsquo;ll also enter a 6-digit code from an authenticator app on your phone. Someone who learns your
            password still can&rsquo;t get in. Use any free authenticator app, such as Google Authenticator or Microsoft Authenticator.
          </p>
          {!status.twoStepRequired && (
            <p className="mt-3 text-ink-soft">Not required yet, but administrators will switch it on for every official soon.</p>
          )}
          <div className="mt-6">
            <TwoStep next={next} optional={!status.twoStepRequired} />
          </div>
        </section>
      )}

      {step === "done" && (
        <section className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-bold">You&rsquo;re all set</h2>
          <p className="mt-3">Your undertaking is recorded and you&rsquo;re signed in with two-step sign-in.</p>
          <a href={next} className="mt-6 inline-block font-semibold underline">Continue</a>
        </section>
      )}
    </div>
  );
}
