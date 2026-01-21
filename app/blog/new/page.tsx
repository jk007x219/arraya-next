"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPostPage() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [excerpt, setExcerpt] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();
  
    async function submit() {
        if (!title.trim() || !content.trim()) {
            alert("กรุณากรอกข้อมูลให้ครบทั้ง Title และ Content");
            return;
        }

        setIsSubmitting(true);
        const slug = title.toLowerCase().trim().replaceAll(" ", "-");
        
        try {
            const res = await fetch("/api/posts", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    slug,
                    title,
                    content,
                    excerpt: excerpt || title.substring(0, 50),
                    date: new Date().toISOString().slice(0, 10),
                }),
            });

            if (res.ok) {
                router.refresh(); 
                router.push("/blog");
            } else {
                alert("สร้างไม่สำเร็จ กรุณาลองใหม่");
            }
        } catch (error) {
            alert("เกิดข้อผิดพลาดในการเชื่อมต่อ");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section className="container" style={{ maxWidth: "800px" }}>
            <div className="card">
                <h1 style={{ textAlign: "left" }}>Create New Post</h1>
                
                <label>Title</label>
                <input
                    placeholder="หัวข้อบทความ..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                
                <label>Excerpt (คำโปรยสั้นๆ)</label>
                <textarea
                    placeholder="สรุปใจความสำคัญ..."
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    rows={3}
                />

                <label>Content</label>
                <textarea
                    placeholder="เขียนเนื้อหาของคุณที่นี่..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={12}
                />

                <div style={{ marginTop: "1rem", textAlign: "right" }}>
                     <button onClick={() => router.back()} className="btn" style={{ background: "transparent", border: "1px solid var(--border)", marginRight: "10px" }}>Cancel</button>
                    <button 
                        onClick={submit} 
                        className="btn" 
                        disabled={isSubmitting}
                        style={{ opacity: isSubmitting ? 0.5 : 1 }}
                    >
                        {isSubmitting ? "Saving..." : "Publish Post"}
                    </button>
                </div>
            </div>
        </section>
    );
}