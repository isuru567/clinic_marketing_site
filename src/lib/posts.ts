import { createClient } from "@supabase/supabase-js";

export type Post = { slug: string; title: string; excerpt: string | null; content: string; image: string | null; created_at: string };

function db() {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  return SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) : null;
}
export async function getPosts(): Promise<Post[]> {
  const c = db();
  if (!c) return [];
  const { data } = await c.from("posts").select("*").eq("published", true).order("created_at", { ascending: false });
  return data ?? [];
}
export async function getPost(slug: string): Promise<Post | null> {
  const c = db();
  if (!c) return null;
  const { data } = await c.from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return data;
}
export const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });