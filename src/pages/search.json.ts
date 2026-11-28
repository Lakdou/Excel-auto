import type { APIRoute } from "astro";
import { CATEGORIES, KINDS } from "../config";
import { formatDate, getPosts, url } from "../utils/posts";

/** Index de recherche léger, chargé à la première ouverture de la recherche (Ctrl+K). */
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const items = posts.map((post) => {
    const { title, description, pubDate, category, kind, tags } = post.data;
    return {
      title,
      description,
      url: url(`/blog/${post.id}/`),
      date: formatDate(pubDate),
      category: CATEGORIES[category].label,
      accent: CATEGORIES[category].accent,
      kind: KINDS[kind].label,
      tags,
    };
  });
  return new Response(JSON.stringify(items), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
