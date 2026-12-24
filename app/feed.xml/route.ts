import { site } from "@/site.config";
import { getSite } from "@/lib/content";
import { href } from "@/lib/tree";
import { absolute, clip } from "@/lib/seo";

export const dynamic = "force-static";

const ITEMS = 30;

const xml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS of the newest notes. */
export async function GET() {
  const data = await getSite();
  const items = [...data.notes]
    .sort((a, b) => b.created.localeCompare(a.created))
    .slice(0, ITEMS)
    .map((n) => {
      const url = xml(absolute(href(n.slug)));
      return `    <item>
      <title>${xml(n.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(n.created).toUTCString()}</pubDate>
      <description>${xml(clip(n.summary || n.excerpt, 300))}</description>
    </item>`;
    });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(site.name)}</title>
    <link>${xml(absolute("/"))}</link>
    <description>${xml(site.description)}</description>
    <atom:link href="${xml(absolute("/feed.xml"))}" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
