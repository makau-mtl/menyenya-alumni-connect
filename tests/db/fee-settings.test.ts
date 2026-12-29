import { beforeAll, describe, expect, it } from "vitest";
import { as, assignRole, createUser, freshDatabase, personFor, type Db } from "./harness";

// Who can change membership fees and the founding cap (fee regulations, December 2026).
let db: Db;
let admin: string, treasurer: string, member: string;

beforeAll(async () => {
  db = await freshDatabase();
  admin = await createUser(db, "admin@example.com", "Ada Admin");
  treasurer = await createUser(db, "treasurer@example.com", "Tia Treasurer");
  member = await createUser(db, "member@example.com", "Meg Member");
  await assignRole(db, (await personFor(db, admin))!, "admin");
  await assignRole(db, (await personFor(db, treasurer))!, "treasurer");
}, 60_000);

const updated = (r: { affectedRows?: number }) => r.affectedRows ?? 0;

describe("fee settings", () => {
  it("only administrators can change a fee", async () => {
    for (const user of [treasurer, member]) {
      await as(db, { user }, async () => {
        expect(updated(await db.query("update public.member_categories set fee_amount = 1 where key = 'alumnus'"))).toBe(0);
      });
    }
    await as(db, "anon", async () => {
      const changed = await db.query("update public.member_categories set fee_amount = 1 where key = 'alumnus'").then(updated, () => 0);
      expect(changed).toBe(0);
    });
    await as(db, { user: admin }, async () => {
      expect(updated(await db.query("update public.member_categories set fee_amount = 2500 where key = 'alumnus'"))).toBe(1);
    });
    const { rows } = await db.query<{ fee_amount: string }>("select fee_amount from public.member_categories where key = 'alumnus'");
    expect(Number(rows[0].fee_amount)).toBe(2500);
  });

  it("only administrators can change the founding cap", async () => {
    const setCap = "update public.module_settings set config = config || '{\"founding_cap\": 5}'::jsonb where module_key = 'membership_fees'";
    await as(db, { user: member }, async () => {
      expect(updated(await db.query(setCap))).toBe(0);
    });
    await as(db, { user: admin }, async () => {
      expect(updated(await db.query(setCap))).toBe(1);
    });
    const { rows } = await db.query<{ left: number }>("select public.founding_places_left() as left");
    expect(Number(rows[0].left)).toBe(5);
  });
});
