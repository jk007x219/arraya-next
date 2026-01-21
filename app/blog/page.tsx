"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import DeleteButton from "./DeleteButton";

export default function BlogPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const sourceParam = searchParams.get("source");
  const source = sourceParam === "news" ? "news" : "products";

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [data, setData] = useState<any>({ internal: [], external: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/aggregate?source=${source}&q=${encodeURIComponent(q)}`
        );
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchData();
      router.replace(`?source=${source}&q=${q}`, { scroll: false });
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [q, source, router]);

  return (
    <section className="container">
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "3rem",
          paddingBottom: "1.5rem",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <h1 style={{ marginBottom: 0, fontSize: "2.5rem", textAlign: "left" }}>
          Blog Aggregator
        </h1>
        <Link className="btn" href="/blog/new">
          + New Post
        </Link>
      </div>

      {/* Internal Posts Section */}
      <h2 style={{ marginBottom: "1.5rem", fontSize: "1.75rem" }}>
        📝 My Posts
      </h2>
      <div className="grid">
        {data.internal?.map((p: any) => (
          <article key={p.slug || p.id} className="card">
            <div style={{ flex: 1 }}>
              <h3
                style={{
                  fontSize: "1.25rem",
                  marginBottom: "0.75rem",
                  fontWeight: "700",
                  color: "var(--text-main)",
                }}
              >
                {p.title}
              </h3>
              <p
                className="line-clamp-2"
                style={{
                  fontSize: "0.95rem",
                  color: "var(--text-muted)",
                  lineHeight: "1.6",
                }}
              >
                {p.excerpt ||
                  (p.content ? p.content.substring(0, 100) + "..." : "")}
              </p>
            </div>
            <div
              style={{
                marginTop: "auto",
                paddingTop: "1.5rem",
                borderTop: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {p.date && (
                <small
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  📅 {p.date}
                </small>
              )}
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  className="btn"
                  style={{
                    padding: "8px 16px",
                    fontSize: "0.85rem",
                    flex: 1,
                    minWidth: "70px",
                  }}
                  href={`/blog/${p.slug}`}
                >
                  Read
                </Link>
                <Link
                  className="btn btn-outline"
                  style={{
                    padding: "8px 16px",
                    fontSize: "0.85rem",
                    flex: 1,
                    minWidth: "70px",
                  }}
                  href={`/blog/edit/${p.slug}`}
                >
                  Edit
                </Link>
                <DeleteButton slug={p.slug} />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* External Data Controls Bar */}
      <div className="controls-bar">
        <h2 style={{ marginBottom: 0, fontSize: "1.75rem" }}>
          {source === "news" ? "📰 External News" : "🛍️ External Products"}
        </h2>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <div className="toggle-group">
            <Link
              href="?source=products"
              onClick={() => setQ("")}
              className={`toggle-btn ${source === "products" ? "active" : ""}`}
            >
              Products
            </Link>
            <Link
              href="?source=news"
              onClick={() => setQ("")}
              className={`toggle-btn ${source === "news" ? "active" : ""}`}
            >
              News
            </Link>
          </div>

          <div className="search-wrapper">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="🔍 Search..."
              className="search-input"
            />
          </div>
        </div>
      </div>

      {/* Error Display */}
      {data.error && (
        <div
          style={{
            color: "#ef4444",
            background: "rgba(239, 68, 68, 0.1)",
            padding: "1rem",
            borderRadius: "12px",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            marginBottom: "1.5rem",
          }}
        >
          ⚠️ {data.error}
        </div>
      )}

      {/* External Data Grid */}
      <div
        className="grid"
        style={{
          opacity: loading ? 0.5 : 1,
          transition: "opacity 0.3s ease",
        }}
      >
        {data.external?.map((x: any, index: number) => (
          <article key={index} className="card">
            {x.image && (
              <div className="product-img-box">
                <img src={x.image} alt={x.title} />
              </div>
            )}

            <div style={{ flex: 1 }}>
              <h3
                style={{
                  fontSize: "1.25rem",
                  marginBottom: "0.75rem",
                  fontWeight: "700",
                  color: "var(--text-main)",
                }}
              >
                {x.title}
              </h3>
              {x.subtitle && (
                <p
                  className="line-clamp-2"
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--text-muted)",
                    lineHeight: "1.6",
                  }}
                >
                  {x.subtitle}
                </p>
              )}
            </div>

            <div
              style={{
                marginTop: "auto",
                paddingTop: "1.5rem",
                borderTop: "1px solid var(--border)",
                display: "flex",
                justifyContent: "center",
              }}
            >
              {x.url && (
                <a
                  href={x.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    padding: "8px 20px",
                    fontSize: "0.85rem",
                    width: "100%",
                  }}
                >
                  Open ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Loading Indicator */}
      {loading && (
        <div
          style={{
            textAlign: "center",
            padding: "2rem",
            color: "var(--text-muted)",
            fontSize: "0.95rem",
          }}
        >
          ⏳ Loading...
        </div>
      )}
    </section>
  );
}

export interface ExternalItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  image?: string;
}