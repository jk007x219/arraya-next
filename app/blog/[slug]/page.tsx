export const dynamic = "force-dynamic";
export const dynamicParams = true; 

import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "../../lib/posts";

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) return notFound();

    return (
        <section className="container" style={{ maxWidth: "800px" }}>
            <Link href="/blog" className="back-link">← Back to Blog</Link>
            
            <article>
                <header style={{ marginBottom: "2rem", borderBottom: "1px solid var(--border)", paddingBottom: "1rem" }}>
                    <h1 style={{ textAlign: "left", fontSize: "3rem", lineHeight: "1.2" }}>{post.title}</h1>
                    <div style={{ color: "var(--primary)", fontWeight: "bold" }}>
                        Published on {post.date}
                    </div>
                </header>

                <div className="blog-detail-content" style={{ whiteSpace: "pre-wrap" }}>
                    {post.content}
                </div>
            </article>
        </section>
    );
}