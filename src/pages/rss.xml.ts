import type { APIRoute } from "astro";
import { defaultLocale, site } from "../data/site";
import { ui } from "../i18n/ui";
import { href, postId, postsIn } from "../i18n/routes";
import { preview } from "../lib/env";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The articles of the default language, newest first, for readers and aggregators.
export const GET: APIRoute = async ({ site: base }) => {
  const posts = preview
    ? []
    : (await postsIn(defaultLocale)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const items = await Promise.all(
    posts.map(async (p) => {
      const url = new URL(await href({ kind: "post", post: postId(p) }, defaultLocale), base).href;
      return [
        "    <item>",
        `      <title>${escape(p.data.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid>${url}</guid>`,
        `      <description>${escape(p.data.excerpt)}</description>`,
        `      <pubDate>${p.data.date.toUTCString()}</pubDate>`,
        "    </item>",
      ].join("\n");
    }),
  );
  const blog = new URL(await href({ kind: "blog" }, defaultLocale), base).href;
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>${escape(`${site.name} : ${ui[defaultLocale].blog.title}`)}</title>\n    <link>${blog}</link>\n    <description>${escape(ui[defaultLocale].blog.intro)}</description>\n${items.join("\n")}\n  </channel>\n</rss>\n`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
};
