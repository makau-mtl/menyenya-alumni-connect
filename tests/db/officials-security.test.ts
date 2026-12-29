import { beforeAll, describe, expect, it } from "vitest";
import { as, assignRole, createUser, freshDatabase, personFor, type Db } from "./harness";

// Officials' undertaking and two-step sign-in (December 2026, Part 2).
let db: Db;
let admin: string, treasurer: string, member: string;
let treasurerPerson: string;

const isFinance = async () => (await db.query<{ ok: boolean }>("select public.is_finance() as ok")).rows[0].ok;
const status = async () => (await db.query<{ s: Record<string, unknown> }>("select public.my_official_status() as s")).rows[0].s;

beforeAll(async () => {
  db = await freshDatabase();
  admin = await createUser(db, "admin@example.com", "Ada Admin");
  treasurer = await createUser(db, "treasurer@example.com", "Tia Treasurer");
  member = await createUser(db, "member@example.com", "Meg Member");
  await assignRole(db, (await personFor(db, admin))!, "admin");
  treasurerPerson = (await personFor(db, treasurer))!;
  await assignRole(db, treasurerPerson, "treasurer", "association", null, { undertaking: false });
}, 60_000);

describe("the officials' undertaking", () => {
  it("keeps a new official's role off until they accept it", async () => {
    await as(db, { user: treasurer }, async () => {
      expect(await isFinance()).toBe(false);
      expect(await status()).toMatchObject({ is_official: true, undertaking_accepted: false, undertaking_version: "v1" });
      // Their role doesn't let them see money records yet.
      expect((await db.query("select * from public.pledges")).rows.length).toBe(0);
    });
  });

  it("refuses an out-of-date wording, and non-officials", async () => {
    await as(db, { user: treasurer }, async () => {
      await expect(db.query("select public.accept_official_undertaking('v0')")).rejects.toThrow(/updated/);
    });
    await as(db, { user: member }, async () => {
      await expect(db.query("select public.accept_official_undertaking('v1')")).rejects.toThrow(/Only officials/);
      expect(await status()).toMatchObject({ is_official: false });
    });
  });

  it("turns the role on once accepted, and records it once with an audit entry", async () => {
    await as(db, { user: treasurer }, async () => {
      await db.query("select public.accept_official_undertaking('v1')");
      await db.query("select public.accept_official_undertaking('v1')");
      expect(await isFinance()).toBe(true);
      expect(await status()).toMatchObject({ undertaking_accepted: true });
    });
    const rows = await db.query("select 1 from public.member_declarations where person_id = $1 and kind = 'official_undertaking'", [treasurerPerson]);
    expect(rows.rows.length).toBe(1);
    const audit = await db.query("select 1 from public.audit_log where action = 'official_undertaking.accept' and entity_id = $1", [treasurerPerson]);
    expect(audit.rows.length).toBe(1);
  });
});

describe("two-step sign-in for officials", () => {
  it("can only be switched on by an administrator signed in with two-step", async () => {
    const on = "update public.module_settings set enabled = true where module_key = 'officials_two_step'";
    await as(db, { user: admin }, async () => {
      await expect(db.query(on)).rejects.toThrow(/two-step/);
    });
    await as(db, { user: admin, aal: "aal2" }, async () => {
      expect((await db.query(on)).affectedRows).toBe(1);
    });
  });

  it("then needs a two-step session for every official role", async () => {
    await as(db, { user: treasurer }, async () => {
      expect(await isFinance()).toBe(false);
      expect(await status()).toMatchObject({ two_step_required: true, aal: "aal1" });
    });
    await as(db, { user: treasurer, aal: "aal2" }, async () => {
      expect(await isFinance()).toBe(true);
    });
    // An administrator without two-step is not an administrator for now, so can't switch it off.
    await as(db, { user: admin }, async () => {
      expect((await db.query("update public.module_settings set enabled = false where module_key = 'officials_two_step'")).affectedRows).toBe(0);
    });
  });

  it("shows administrators who has accepted and set up two-step", async () => {
    await db.query("insert into auth.mfa_factors (user_id, status) values ($1, 'verified')", [treasurer]);
    await as(db, { user: admin, aal: "aal2" }, async () => {
      const r = await db.query<{ full_name: string; two_step_set_up: boolean; undertaking_accepted_at: string | null }>(
        "select full_name, two_step_set_up, undertaking_accepted_at from public.officials_security_overview()");
      expect(r.rows.map((x) => [x.full_name, x.two_step_set_up, x.undertaking_accepted_at !== null])).toEqual([
        ["Ada Admin", false, true],
        ["Tia Treasurer", true, true],
      ]);
    });
    await as(db, { user: treasurer, aal: "aal2" }, async () => {
      expect((await db.query("select * from public.officials_security_overview()")).rows).toEqual([]);
    });
  });
});

describe("paused features", () => {
  it("hides the bursary fund from the public and keeps welfare off", async () => {
    await as(db, "anon", async () => {
      expect((await db.query("select 1 from public.causes where slug = 'bursary-fund'")).rows).toEqual([]);
    });
    const w = await db.query<{ enabled: boolean }>("select enabled from public.module_settings where module_key = 'welfare'");
    expect(w.rows[0].enabled).toBe(false);
    const c = await db.query<{ lifecycle: string }>("select lifecycle from public.causes where slug = 'bursary-fund'");
    expect(c.rows[0].lifecycle).toBe("draft");
  });
});
