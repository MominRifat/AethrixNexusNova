import { getMedia } from "@/lib/store";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const data = await getMedia((await params).id);
  if (!(data instanceof ArrayBuffer)) return new Response("Not found", { status: 404 });
  return new Response(data, {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
