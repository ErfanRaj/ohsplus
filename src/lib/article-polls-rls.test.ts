import { randomUUID } from "node:crypto";
import postgres from "postgres";
import { describe, expect, it } from "vitest";

// Evaluate the deployed predicate on database fixtures; always roll back.
// The sandbox database role cannot impersonate anon/authenticated.
const databaseUrl = process.env["SUPABASE_DB_URL"];
const rollback = new Error("ROLLBACK_TEST_FIXTURES");

async function visiblePublicPolls() {
  if (!databaseUrl) throw new Error("SUPABASE_DB_URL is required for RLS tests");
  const sql = postgres(databaseUrl, { max: 1, prepare: false });
  const ids: string[] = [];
  let visible: string[] = [];
  try {
    await sql.begin(async (tx) => {
      for (const kind of ["published", "inactive", "draft", "archived", "deleted"]) {
        const articleId = randomUUID();
        const pollId = randomUUID();
        ids.push(pollId);
        const status = kind === "draft" || kind === "archived" ? kind : "published";
        await tx`INSERT INTO public.articles (id, slug, title, status, deleted_at)
          VALUES (${articleId}, ${`rls-test-${articleId}`}, 'RLS test',
          ${status}::public.content_status, ${kind === "deleted" ? new Date() : null})`;
        await tx`INSERT INTO public.article_polls (id, article_id, question, is_active)
          VALUES (${pollId}, ${articleId}, ${kind}, ${kind !== "inactive"})`;
      }
      const policies = await tx`SELECT qual, roles::text AS roles FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'article_polls'
        AND policyname = 'polls public read'`;
      const policy = policies[0];
      if (!policy || typeof policy["qual"] !== "string") throw new Error("Missing public poll policy");
      expect(policy["roles"]).toBe("{anon,authenticated}");
      // This expression comes only from PostgreSQL's trusted policy catalog.
      const rows = await tx`SELECT question FROM public.article_polls
        WHERE id IN ${tx(ids)} AND (${tx.unsafe(policy["qual"])}) ORDER BY question`;
      visible = rows.map((row) => String(row["question"]));
      throw rollback;
    });
  } catch (error) {
    if (error !== rollback) throw error;
  } finally {
    await sql.end();
  }
  return visible;
}

describe("article poll row-level access", () => {
  it("guests see only active polls on published, undeleted articles", async () => {
    expect(await visiblePublicPolls()).toEqual(["published"]);
  });
  it("staff retain their authenticated management policy", async () => {
    if (!databaseUrl) throw new Error("SUPABASE_DB_URL is required for RLS tests");
    const sql = postgres(databaseUrl, { max: 1, prepare: false });
    try {
      const rows = await sql`SELECT cmd, roles::text AS roles, qual, with_check
        FROM pg_policies WHERE schemaname = 'public' AND tablename = 'article_polls'
        AND policyname = 'polls staff write'`;
      expect(rows[0]).toMatchObject({ cmd: "ALL", roles: "{authenticated}",
        qual: "is_staff(auth.uid())", with_check: "is_staff(auth.uid())" });
    } finally { await sql.end(); }
  });
});