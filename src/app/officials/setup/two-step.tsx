"use client";

import { useEffect, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { buttonClass, inputClass } from "@/components/ui";

type Mode = { kind: "loading" } | { kind: "verify"; factorId: string } | { kind: "start" } | { kind: "enrol"; factorId: string; qr: string; secret: string };

// Sets up an authenticator app (Supabase Auth's free TOTP factor), or asks for its code at sign-in.
export function TwoStep({ next, optional }: { next: string; optional: boolean }) {
  const [mode, setMode] = useState<Mode>({ kind: "loading" });
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createBrowserSupabase();
    supabase.auth.mfa.listFactors().then(({ data }) => {
      const verified = data?.totp?.[0];
      setMode(verified ? { kind: "verify", factorId: verified.id } : { kind: "start" });
    });
  }, []);

  async function enrol() {
    setBusy(true);
    setError("");
    const supabase = createBrowserSupabase();
    // Clear any half-finished set-up from an earlier attempt.
    const { data: list } = await supabase.auth.mfa.listFactors();
    for (const f of list?.all ?? []) {
      if (f.status !== "verified") await supabase.auth.mfa.unenroll({ factorId: f.id });
    }
    const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: "Authenticator app" });
    setBusy(false);
    if (error || !data) return setError("Two-step sign-in couldn't be started. Please try again.");
    setMode({ kind: "enrol", factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
  }

  async function verify(factorId: string) {
    const clean = code.replace(/\s/g, "");
    if (!/^\d{6}$/.test(clean)) return setError("Enter the 6-digit code from your app.");
    setBusy(true);
    setError("");
    const { error } = await createBrowserSupabase().auth.mfa.challengeAndVerify({ factorId, code: clean });
    setBusy(false);
    if (error) return setError("That code didn't work. Codes change every 30 seconds; enter the newest one.");
    window.location.assign(next);
  }

  const codeField = (factorId: string) => (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        verify(factorId);
      }}
      className="flex flex-col gap-3"
    >
      <label htmlFor="two-step-code" className="font-semibold">6-digit code</label>
      <input id="two-step-code" value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" autoComplete="one-time-code"
        maxLength={7} className={`${inputClass} max-w-40 text-lg tracking-widest`} autoFocus />
      <button type="submit" disabled={busy} className={`${buttonClass("primary")} self-start`}>{busy ? "Checking…" : "Confirm"}</button>
    </form>
  );

  return (
    <div className="flex flex-col gap-5">
      {mode.kind === "loading" && <p className="text-ink-soft">One moment…</p>}
      {mode.kind === "verify" && (
        <>
          <p>Open your authenticator app and enter the code it shows for Menyenya.</p>
          {codeField(mode.factorId)}
        </>
      )}
      {mode.kind === "start" && (
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" onClick={enrol} disabled={busy} className={buttonClass("primary")}>{busy ? "Starting…" : "Set up two-step sign-in"}</button>
          {optional && <a href={next} className="font-semibold underline">Not now</a>}
        </div>
      )}
      {mode.kind === "enrol" && (
        <>
          <ol className="flex list-decimal flex-col gap-2 pl-5">
            <li>Install a free authenticator app on your phone if you don&rsquo;t have one.</li>
            <li>In the app, add an account and scan this code. Setting up on this phone? Enter the key below in the app instead.</li>
            <li>Enter the 6-digit code the app shows.</li>
          </ol>
          {/* The QR code is an image Supabase generates; it never leaves this page. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mode.qr} alt="QR code for your authenticator app" width={180} height={180} className="rounded-md border border-line bg-white p-2" />
          <p className="text-sm">
            Key: <code className="break-all rounded bg-gold-tint px-1">{mode.secret}</code>
          </p>
          {codeField(mode.factorId)}
        </>
      )}
      {error && <p role="alert" className="font-semibold text-alert">{error}</p>}
    </div>
  );
}
