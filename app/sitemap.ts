import type { MetadataRoute } from "next";
import { getBlogs } from "@/lib/database";
import { getSiteUrl } from "@/lib/linkedin";
import { isPublished } from "@/data/blogs";

// Read the DB per request so newly published posts appear without a rebuild.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl();
  const posts = (await getBlogs()).filter(isPublished);
  return [
    { url: site, changeFrequency: "monthly", priority: 1 },
    ...posts.map((post) => ({
      url: `${site}/blog/${post.slug}`,
      // Post dates are free text from the admin form; skip ones that don't parse.
      lastModified: Number.isNaN(Date.parse(post.date)) ? undefined : new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
