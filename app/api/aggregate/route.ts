import { getPosts } from "@/app/lib/posts";
import { fetchExternal } from "@/app/services/external";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const source = searchParams.get("source") === "news" ? "news" : "products";
  const q = searchParams.get("q")?.trim() || undefined;

  const [internal, external] = await Promise.all([
    getPosts(), // ดึงข้อมูลภายใน (ถ้าเป็น Async)
    fetchExternal(source, q)
  ]);

  return Response.json({ source, q, internal, external });
}