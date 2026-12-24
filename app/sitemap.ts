import type { MetadataRoute } from "next";
import { byUpdated, getSite, type Folder } from "@/lib/content";
import { href } from "@/lib/tree";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

/** Newest update anywhere inside a folder. */
function folderUpdated(folder: Folder): string | undefined {
  return [...folder.notes.map((n) => n.updated), ...folder.folders.map(folderUpdated)]
    .filter((d): d is string => !!d)
    .sort()
    .pop();
}

// History pages are left out on purpose: they are noindex.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getSite();
  const latest = byUpdated(data.notes)[0]?.updated;

  return [
    { url: absolute("/"), lastModified: latest },
    { url: absolute("/notes"), lastModified: latest },
    { url: absolute("/recent"), lastModified: latest },
    { url: absolute("/about") },
    ...[...data.folderBySlug.values()]
      .filter((f) => f.slug)
      .map((f) => ({ url: absolute(href(f.slug)), lastModified: folderUpdated(f) })),
    ...data.notes.map((n) => ({ url: absolute(href(n.slug)), lastModified: n.updated })),
  ];
}
