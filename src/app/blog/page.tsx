import Link from "next/link";
import { Heading, Photo } from "@/components/ui";
import { CTA } from "@/components/sections";
import { getPosts, fmtDate } from "@/lib/posts";

export const revalidate = 60;
export const metadata = { title: "Blog", description: "News, tips and guides for running a modern clinic." };

export default async function Blog() {
  const posts = await getPosts();
  return <>
    <section className="section">
      <div className="wrap">
        <Heading as="h1" title="Blog" text="News, tips and guides for running a modern clinic." />
        {posts.length === 0 && <p className="text-center text-muted">No posts yet. Check back soon.</p>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map(p => <article key={p.slug} className="card">
            {p.image && <Photo src={p.image} alt={p.title} className="mb-4 h-44" />}
            <p className="text-sm text-muted">{fmtDate(p.created_at)}</p>
            <h2 className="mt-1 text-lg font-semibold"><Link href={`/blog/${p.slug}`} className="hover:text-primary">{p.title}</Link></h2>
            {p.excerpt && <p className="my-2 text-sm text-muted">{p.excerpt}</p>}
            <Link href={`/blog/${p.slug}`} className="text-sm font-semibold text-primary">Read more</Link>
          </article>)}
        </div>
      </div>
    </section>
    <CTA />
  </>;
}