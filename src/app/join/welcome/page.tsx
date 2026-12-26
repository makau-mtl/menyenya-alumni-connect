import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getMember } from "@/lib/members/session";
import { formatKes } from "@/lib/money";
import { buttonClass } from "@/components/ui";
import { ClearJoinDraft } from "@/components/join/clear-draft";

export const metadata: Metadata = { title: "Welcome", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function WelcomePage() {
  const member = await getMember();
  if (!member) redirect("/join");
  if (!member.registered) redirect("/join/steps");

  const { data: dueRows } = await member.supabase
    .from("membership_dues")
    .select("reference, amount, fee_type, due_for, status")
    .eq("status", "pending")
    .order("created_at");
  const dues = dueRows ?? [];
  const total = dues.reduce((sum, d) => sum + Number(d.amount), 0);
  const first = member.fullName?.split(" ")[0];

  return (
    <div className="section max-w-2xl pb-16 pt-12 lg:pt-16">
      <ClearJoinDraft storageKey={`mhs-join-${member.userId}`} />
      <p className="inline-block rounded-full bg-tea-tint px-3 py-1 text-sm font-semibold text-tea">Registration complete</p>
      <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Welcome to the association{first ? `, ${first}` : ""}</h1>
      <p className="mt-5 text-lg text-ink-soft">
        You&rsquo;re on the register. {dues.length ? "Your membership starts as soon as you pay. " : ""}You&rsquo;ll hear
        about events and news in your class and region.
      </p>

      {dues.length > 0 && (
        <div className="mt-8 rounded-xl border-2 border-gold bg-gold-tint p-6">
          <h2 className="text-xl font-bold">What to pay</h2>
          <ul className="mt-3 flex flex-col gap-1">
            {dues.map((d) => (
              <li key={d.reference} className="flex flex-wrap justify-between gap-2">
                <span>{d.due_for === "Founding contribution" ? "Founding contribution (one-off)" : d.fee_type === "annual" ? `Membership fee for ${d.due_for}` : d.due_for}</span>
                <span className="font-semibold">{formatKes(Number(d.amount))}</span>
              </li>
            ))}
          </ul>
          {dues.length > 1 && (
            <p className="mt-2 flex justify-between border-t border-gold/60 pt-2 font-bold"><span>Total</span><span>{formatKes(total)}</span></p>
          )}
          <p className="mt-3">Use reference <strong>{dues[0].reference}</strong> when you pay.</p>
          <p className="mt-2 text-sm">
            Payment by M-Pesa to the association&rsquo;s Paybill will be shown here once it is ready. Never pay to a personal number.
          </p>
        </div>
      )}

      <div className="mt-10 rounded-xl border border-line bg-surface p-6">
        <h2 className="text-2xl font-bold">Complete your profile</h2>
        <p className="mt-2 text-ink-soft">
          Optional, and a few minutes. Add a passport-style photo so classmates can put a face to the name, your
          LinkedIn, what you do, and whether you&rsquo;d like to mentor or be mentored.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/app/profile" className={buttonClass("primary", "lg")}>Start building my profile</Link>
          <Link href="/app" className={buttonClass("secondary", "lg")}>Later</Link>
        </div>
      </div>
    </div>
  );
}
