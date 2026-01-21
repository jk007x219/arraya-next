export interface ExternalItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  image?: string;
}

export async function fetchExternal(source: "products" | "news", q?: string): Promise<ExternalItem[]> {
  const term = q ? q.trim().toLowerCase() : "";

  // --- PRODUCTS ---
  if (source === "products") {
    try {
      const res = await fetch("https://fakestoreapi.com/products", { cache: "no-store" });
      if (!res.ok) return [];
      
      const items = await res.json();
      if (!Array.isArray(items)) return [];

      let filtered = items;

      if (term) {
        // 1. Filter: กรองเอาเฉพาะตัวที่เกี่ยวข้อง
        filtered = items.filter((p: any) => 
          `${p.title} ${p.category} ${p.description}`.toLowerCase().includes(term)
        );

        // 2. Sort: ใช้ระบบ Score (2 คะแนน = ขึ้นต้นด้วย, 1 คะแนน = มีคำในชื่อ)
        const getScore = (title: string) => {
          const t = title.toLowerCase();
          if (t.startsWith(term)) return 2;
          if (t.includes(term)) return 1;
          return 0;
        };

        filtered.sort((a: any, b: any) => getScore(b.title) - getScore(a.title));
      }

      return filtered.slice(0, 6).map((p: any) => ({
        id: String(p.id),
        title: p.title,
        subtitle: `$${p.price} • ${p.category}`,
        url: p.image,
        image: p.image,
      }));
    } catch (e) {
      console.error("Products error:", e);
      return [];
    }
  }

  // --- NEWS ---
  try {
    const url = new URL("https://hn.algolia.com/api/v1/search");
    url.searchParams.set("tags", "story");
    url.searchParams.set("hitsPerPage", "6");

    if (term) {
      url.searchParams.set("query", term);
      url.searchParams.set("restrictSearchableAttributes", "title,url");
    }

    const res = await fetch(url.toString(), { cache: "no-store" });
    const data = await res.json();

    return (data.hits || []).map((h: any) => ({
      id: String(h.objectID),
      title: h.title,
      subtitle: `${h.points ?? 0} points • by ${h.author}`,
      url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
    }));
  } catch (e) {
    console.error("News error:", e);
    return [];
  }
}