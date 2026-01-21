"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditPostPage() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [excerpt, setExcerpt] = useState("");
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const params = useParams();
    const slug = params.slug as string;

    useEffect(() => {
        async function loadPost() {
            try {
                const res = await fetch("/api/posts");
                const posts = await res.json();
                const post = posts.find((p: any) => p.slug === slug);
                
                if (post) {
                    setTitle(post.title);
                    setContent(post.content);
                    setExcerpt(post.excerpt || "");
                } else {
                    alert("ไม่พบบทความ");
                    router.push("/blog");
                }
            } catch (error) {
                alert("เกิดข้อผิดพลาด");
            } finally {
                setLoading(false);
            }
        }
        loadPost();
    }, [slug, router]);

    async function submit() {
        if (!title.trim() || !content.trim()) return;

        try {
            const res = await fetch("/api/posts", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ slug, title, content, excerpt }),
            });

            if (res.ok) {
                router.refresh();
                router.push("/blog");
            } else {
                alert("บันทึกไม่สำเร็จ");
            }
        } catch (error) {
            alert("Error: " + error);
        }
    }

    if (loading) return <div className="container"><p style={{textAlign:"center"}}>Loading...</p></div>;

    return (
        <section className="container" style={{ maxWidth: "800px" }}>
            <div className="card">
                <h1 style={{ textAlign: "left" }}>Edit Post</h1>
                
                <label>Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} />
                
                <label>Excerpt</label>
                <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={3} />
                
                <label>Content</label>
                <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={12} />
                
                <div style={{ marginTop: "1rem", textAlign: "right", display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                    <button onClick={() => router.push("/blog")} className="btn" style={{ background: "transparent", border: "1px solid var(--border)" }}>Cancel</button>
                    <button onClick={submit} className="btn">Save Changes</button>
                </div>
            </div>
        </section>
    );
}