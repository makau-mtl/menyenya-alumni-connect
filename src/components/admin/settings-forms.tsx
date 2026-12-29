"use client";

import { startTransition, useActionState } from "react";
import { useToastResult } from "@/components/use-toast-result";
import { assignRole, saveFeeSettings, saveMemberSettings, setOfficialsTwoStep } from "@/app/admin/actions";
import { Field, buttonClass, inputClass } from "@/components/ui";
import { useState } from "react";

const roleLabels: Record<string, string> = {
  cohort_rep: "Class rep (for their own class)",
  cluster_rep: "Regional cluster rep (for their own region)",
  verifier: "Verifier",
  admin: "Administrator",
};

function Save({ pending, state, label = "Save" }: { pending: boolean; state: { ok?: boolean; message?: string } | null; label?: string }) {
  useToastResult(state);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <button type="submit" disabled={pending} className={buttonClass("primary")}>{pending ? "Saving…" : label}</button>
      {state?.message && <p role="status" className={`font-semibold ${state.ok ? "text-tea" : "text-alert"}`}>{state.message}</p>}
    </div>
  );
}

export function MemberSettingsForm({ verification, roles, rejoinDays }: { verification: boolean; roles: { alumnus: string[]; friend: string[] }; rejoinDays: number }) {
  const [state, action, pending] = useActionState(saveMemberSettings, null);
  const [on, setOn] = useState(verification);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="flex max-w-3xl flex-col gap-8"
    >
      <fieldset className="rounded-xl border border-line bg-surface p-6">
        <legend className="px-1 text-xl font-bold">Confirming new members</legend>
        <label className="mt-2 flex items-start gap-3">
          <input type="checkbox" name="verification" checked={on} onChange={(e) => setOn(e.target.checked)} className="mt-1.5 size-4 accent-tea" />
          <span>
            <span className="font-semibold">New members must be confirmed</span>
            <span className="block text-sm text-ink-soft">
              Off: people are members as soon as they finish registering. On: they show as &ldquo;Registered&rdquo; until someone below confirms them.
            </span>
          </span>
        </label>
        <div className={`mt-6 grid gap-6 sm:grid-cols-2 ${on ? "" : "opacity-50"}`}>
          {(["alumnus", "friend"] as const).map((cat) => (
            <div key={cat}>
              <p className="font-semibold">{cat === "alumnus" ? "Who confirms alumni" : "Who confirms friends of the alumni"}</p>
              <div className="mt-2 flex flex-col gap-2">
                {Object.entries(roleLabels)
                  .filter(([r]) => cat === "alumnus" || r !== "cohort_rep")
                  .map(([r, label]) => (
                    <label key={r} className="flex items-center gap-2">
                      <input type="checkbox" name={`${cat}_${r}`} defaultChecked={roles[cat].includes(r)} disabled={!on} className="size-4 accent-tea" />
                      {label}
                    </label>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className="rounded-xl border border-line bg-surface p-6">
        <legend className="px-1 text-xl font-bold">Terminating membership</legend>
        <Field label="Rejoin window (days)" name="rejoinDays" hint="How long a member who terminates can rejoin with everything restored. A deletion request is carried out when this window closes.">
          <input id="rejoinDays" name="rejoinDays" type="number" min={0} max={365} defaultValue={rejoinDays} className={`${inputClass} sm:max-w-32`} />
        </Field>
      </fieldset>
      <Save pending={pending} state={state} />
    </form>
  );
}

export type FeeSettings = {
  feesOn: boolean;
  fees: Record<"alumnus" | "young" | "life" | "friend", number>;
  founding: { alumnus: number; young: number };
  foundingCap: number;
  foundingCapRaised: boolean;
  foundingTaken: number;
  renewalOpens: string;
  graceUntil: string;
  votingCutoff: string;
};

const feeLabels = { alumnus: "Ordinary (a year)", young: "Young (a year)", life: "Life (once)", friend: "Associate (a year, from the AGM)" } as const;

export function FeeSettingsForm({ s }: { s: FeeSettings }) {
  const [state, action, pending] = useActionState(saveFeeSettings, null);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        startTransition(() => action(new FormData(e.currentTarget)));
      }}
      className="flex max-w-3xl flex-col gap-8"
    >
      <fieldset className="rounded-xl border border-line bg-surface p-6">
        <legend className="px-1 text-xl font-bold">Membership fees</legend>
        <label className="mt-2 flex items-start gap-3">
          <input type="checkbox" name="fees_on" defaultChecked={s.feesOn} className="mt-1.5 size-4 accent-tea" />
          <span>
            <span className="font-semibold">Ask new members to pay when they register</span>
            <span className="block text-sm text-ink-soft">Switch on when M-Pesa payment is ready. Membership starts once the payment is received.</span>
          </span>
        </label>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {(Object.keys(feeLabels) as (keyof typeof feeLabels)[]).map((k) => (
            <Field key={k} label={`${feeLabels[k]}, KES`} name={`fee_${k}`}>
              <input id={`fee_${k}`} name={`fee_${k}`} inputMode="numeric" defaultValue={s.fees[k]} className={`${inputClass} sm:max-w-40`} />
            </Field>
          ))}
        </div>
      </fieldset>

      <fieldset className="rounded-xl border border-line bg-surface p-6">
        <legend className="px-1 text-xl font-bold">Founding members</legend>
        <p className="text-sm text-ink-soft">
          The first paid-up members up to the cap are founding members. {s.foundingTaken} of {s.foundingCap} places taken.
          The cap can be raised once{s.foundingCapRaised ? "; it has already been raised" : ""}.
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <Field label="Founding cap" name="founding_cap">
            <input id="founding_cap" name="founding_cap" inputMode="numeric" defaultValue={s.foundingCap} className={`${inputClass} sm:max-w-32`} />
          </Field>
          <Field label="Contribution, Ordinary (KES)" name="founding_alumnus">
            <input id="founding_alumnus" name="founding_alumnus" inputMode="numeric" defaultValue={s.founding.alumnus} className={`${inputClass} sm:max-w-32`} />
          </Field>
          <Field label="Contribution, Young (KES)" name="founding_young">
            <input id="founding_young" name="founding_young" inputMode="numeric" defaultValue={s.founding.young} className={`${inputClass} sm:max-w-32`} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="rounded-xl border border-line bg-surface p-6">
        <legend className="px-1 text-xl font-bold">Membership year</legend>
        <p className="text-sm text-ink-soft">The year runs January to December.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <Field label="Renewal opens (month-day)" name="renewal_opens" hint="For example 10-01 for 1 October.">
            <input id="renewal_opens" name="renewal_opens" defaultValue={s.renewalOpens} className={`${inputClass} sm:max-w-32`} />
          </Field>
          <Field label="Grace period ends (month-day)" name="grace_until" hint="For example 01-31.">
            <input id="grace_until" name="grace_until" defaultValue={s.graceUntil} className={`${inputClass} sm:max-w-32`} />
          </Field>
          <Field label="Cut-off to vote at the AGM" name="voting_cutoff" hint="Paid by this date to vote.">
            <input id="voting_cutoff" name="voting_cutoff" type="date" defaultValue={s.votingCutoff} className={`${inputClass} sm:max-w-44`} />
          </Field>
        </div>
      </fieldset>
      <Save pending={pending} state={state} label="Save fee settings" />
    </form>
  );
}

export type OfficialRow = { name: string; roles: string; undertakingAcceptedAt: string | null; twoStep: boolean };

export function OfficialsSecurity({ required, officials, signedInWithTwoStep }: { required: boolean; officials: OfficialRow[]; signedInWithTwoStep: boolean }) {
  const [state, action, pending] = useActionState(setOfficialsTwoStep, null);
  const notReady = officials.filter((o) => !o.twoStep).length;
  return (
    <div className="flex flex-col gap-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="py-2 pr-4">Official</th>
              <th className="py-2 pr-4">Role</th>
              <th className="py-2 pr-4">Undertaking</th>
              <th className="py-2">Two-step sign-in</th>
            </tr>
          </thead>
          <tbody>
            {officials.map((o) => (
              <tr key={o.name + o.roles} className="border-b border-line last:border-0">
                <td className="py-2 pr-4 font-semibold">{o.name}</td>
                <td className="py-2 pr-4">{o.roles}</td>
                <td className="py-2 pr-4">{o.undertakingAcceptedAt ? `Accepted ${new Date(o.undertakingAcceptedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : <span className="text-alert">Not yet</span>}</td>
                <td className="py-2">{o.twoStep ? "Set up" : <span className="text-alert">Not yet</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          startTransition(() => action(new FormData(e.currentTarget)));
        }}
        className="flex flex-col gap-3"
      >
        <input type="hidden" name="enabled" value={required ? "false" : "true"} />
        <p>
          <strong>Two-step sign-in is {required ? "required" : "not required yet"} for officials.</strong>{" "}
          {required
            ? "Officials enter a code from their authenticator app after their password before their role works."
            : notReady
              ? `${notReady} ${notReady === 1 ? "official hasn't" : "officials haven't"} set it up yet. Once you switch it on, they'll be asked to set it up before their role works.`
              : "Every official has set it up."}
        </p>
        {!required && !signedInWithTwoStep && (
          <p className="text-sm text-ink-soft">
            First set it up for your own account: <a href="/officials/setup?next=/admin/settings" className="font-semibold underline">set up two-step sign-in</a>.
          </p>
        )}
        <Save pending={pending} state={state} label={required ? "Stop requiring two-step sign-in" : "Require two-step sign-in for all officials"} />
      </form>
    </div>
  );
}

type RoleOption = { key: string; name: string; scope: string };

export function AssignRoleForm({
  people, roles, years, regions, committees,
}: {
  people: { id: string; name: string }[];
  roles: RoleOption[];
  years: number[];
  regions: string[];
  committees: { id: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(assignRole, null);
  const [roleKey, setRoleKey] = useState("");
  const scope = roles.find((r) => r.key === roleKey)?.scope ?? "association";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="flex flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Person" name="person" hint="People with a record: members, and officials who have signed in.">
          <select id="person" name="person" required className={inputClass} defaultValue="">
            <option value="" disabled>Choose a person</option>
            {people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </Field>
        <Field label="Role" name="role">
          <select id="role" name="role" required value={roleKey} onChange={(e) => setRoleKey(e.target.value)} className={inputClass}>
            <option value="" disabled>Choose a role</option>
            {roles.map((r) => <option key={r.key} value={r.key}>{r.name}</option>)}
          </select>
        </Field>
        {scope === "cohort" && (
          <Field label="For which cohort" name="year">
            <select id="year" name="year" required className={inputClass} defaultValue="">
              <option value="" disabled>Choose a cohort</option>
              {years.map((y) => <option key={y} value={y}>Class of {y} cohort</option>)}
            </select>
          </Field>
        )}
        {scope === "cluster" && (
          <Field label="For which regional cluster" name="region">
            <select id="region" name="region" required className={inputClass} defaultValue="">
              <option value="" disabled>Choose a region</option>
              {regions.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </Field>
        )}
        {scope === "committee" && (
          <Field label="Which committee" name="committee">
            <select id="committee" name="committee" required className={inputClass} defaultValue="">
              <option value="" disabled>Choose a committee</option>
              {committees.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
        )}
        <Field label="Starts on" name="startsOn">
          <input id="startsOn" name="startsOn" type="date" className={inputClass} />
        </Field>
        <Field label="Term ends (optional)" name="endsOn" hint="For elected roles such as cohort reps. The role ends on this date.">
          <input id="endsOn" name="endsOn" type="date" className={inputClass} />
        </Field>
      </div>
      <Save pending={pending} state={state} label="Give role" />
    </form>
  );
}
