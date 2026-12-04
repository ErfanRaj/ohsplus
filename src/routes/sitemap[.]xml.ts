import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

const BASE_URL = "https://ohsplus.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));

        const includeArticles = isSitemapRouteIncluded(router.routesById["/articles/$slug"]);
        const includeProducts = isSitemapRouteIncluded(router.routesById["/products/$slug"]);

        if (includeArticles || includeProducts) {
          const { createClient } = await import("@supabase/supabase-js");
          const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["VITE_SUPABASE_PUBLISHABLE_KEY"]!;
          const url = process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"]!;
          const supabase = createClient(url, key, {
            auth: { persistSession: false, autoRefreshToken: false },
            global: {
              fetch: (input, init) => {
                const headers = new Headers(init?.headers);
                if (key.startsWith("sb_") && headers.get("Authorization") === "Bearer " + key) {
                  headers.delete("Authorization");
                }
                headers.set("apikey", key);
                return fetch(input, { ...init, headers });
              },
            },
          });

          const pageSize = 1000;
          if (includeArticles) {
            for (let offset = 0; ; ) {
              const { data, error } = await supabase
                .from("articles")
                .select("slug, updated_at")
                .eq("status", "published")
                .is("deleted_at", null)
                .order("id")
                .range(offset, offset + pageSize - 1);
              if (error) throw error;
              if (data.length === 0) break;
              for (const row of data) {
                const location = router.buildLocation({
                  to: "/articles/$slug",
                  params: { slug: row.slug },
                  search: () => ({}),
                  hash: "",
                });
                const path = sitemapPathForLocation(router, location, "/articles/$slug");
                if (path) {
                  entries.push(row.updated_at ? { path, lastmod: row.updated_at } : { path });
                }
              }
              offset += data.length;
            }
          }

          if (includeProducts) {
            for (let offset = 0; ; ) {
              const { data, error } = await supabase
                .from("products")
                .select("slug, updated_at")
                .eq("status", "published")
                .is("deleted_at", null)
                .order("id")
                .range(offset, offset + pageSize - 1);
              if (error) throw error;
              if (data.length === 0) break;
              for (const row of data) {
                const location = router.buildLocation({
                  to: "/products/$slug",
                  params: { slug: row.slug },
                  search: () => ({}),
                  hash: "",
                });
                const path = sitemapPathForLocation(router, location, "/products/$slug");
                if (path) {
                  entries.push(row.updated_at ? { path, lastmod: row.updated_at } : { path });
                }
              }
              offset += data.length;
            }
          }
        }

        if (entries.length === 0) {
          return new Response("No pages are included in this sitemap.", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});