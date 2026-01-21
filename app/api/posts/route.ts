import { getPosts, addPost, deletePost, updatePost } from "@/app/lib/posts";

export const dynamic = 'force-dynamic';
export async function GET() {
  return Response.json(getPosts());
}

export async function POST(req: Request) {
    const data = await req.json();
    addPost(data); // ✅ ต้องมีบรรทัดนี้
    return Response.json({ ok: true });
}

export async function PUT(req: Request) {
  const { slug, title, content, excerpt } = await req.json();
  updatePost(slug, { title, content, excerpt });
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const { slug } = await req.json();
  deletePost(slug);
  return Response.json({ ok: true });
}