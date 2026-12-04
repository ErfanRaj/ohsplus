import { randomUUID } from "node:crypto";
import postgres from "postgres";
import { describe, expect, it } from "vitest";

// Integration tests exercise the public Data API; fixtures are deleted afterwards.
const databaseUrl = process.env["SUPABASE_DB_URL"];

async function visiblePublicPolls() {
  if (!databaseUrl) throw new Error("SUPABASE_DB_URL is required for RLS tests");
  const sql = postgres(databaseUrl, { max: 1, prepare: false });
  const articleIds: string[] = [];
  const ids: string[] = [];
  let visible: string[] = [];
  try {
    await sql.begin(async (tx) => {
      for (const kind of ["published", "inactive", "draft", "archived", "deleted"]) {
        const articleId = randomUUID();
        articleIds.push(articleId);
        const pollId = randomUUID();
        ids.push(pollId);
        const status = kind === "draft" || kind === "archived" ? kind : "published";
        await tx`INSERT INTO public.articles (id, slug, title, status, deleted_at)
          VALUES (${articleId}, ${`rls-test-${articleId}`}, 'RLS test',
          ${status}::public.content_status, ${kind === "deleted" ? new Date() : null})`;
        await tx`INSERT INTO public.article_polls (id, article_id, question, is_active)
          VALUES (${pollId}, ${articleId}, ${kind}, ${kind !== "inactive"})`;
      }
    });
    const url = import.meta.env["VITE_SUPABASE_URL"];
    const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Public Data API configuration is required");
    const params = new URLSearchParams({
      select: "question", id: `in.(${ids.join(",")})`, order: "question",
    });
    const response = await fetch(`${url}/rest/v1/article_polls?${params}`, {
      headers: { apikey: key },
    });
    expect(response.status).toBe(200);
    const rows = await response.json() as Array<{ question: string }>;
    visible = rows.map((row) => row.question);
  } finally {
    if (ids.length) await sql`DELETE FROM public.article_polls WHERE id IN ${sql(ids)}`;
    if (articleIds.length) await sql`DELETE FROM public.articles WHERE id IN ${sql(articleIds)}`;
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