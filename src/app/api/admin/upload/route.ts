import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { checkAdminAuth, createServerSupabaseClient } from "@/lib/supabase/server";
import { ALLOWED_IMAGE_MIME, MAX_IMAGE_BYTES } from "@/lib/validation/schemas";

const EXT_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

export async function POST(request: Request) {
  const auth = await checkAdminAuth();
  if (!auth.configured) {
    return NextResponse.json(
      { error: "Supabase backend is not configured yet." },
      { status: 503 },
    );
  }
  if (!auth.authenticated || !auth.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const folderRaw = String(formData.get("folder") ?? "uploads");
  const folder = folderRaw.replace(/[^a-z0-9_-]/gi, "").slice(0, 32) || "uploads";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing image file." }, { status: 400 });
  }
  if (!ALLOWED_IMAGE_MIME.includes(file.type as (typeof ALLOWED_IMAGE_MIME)[number])) {
    return NextResponse.json(
      { error: "Unsupported image type. Allowed: JPEG, PNG, WebP, AVIF, GIF." },
      { status: 400 },
    );
  }
  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json(
      { error: "Image must be between 1 byte and 5 MB." },
      { status: 400 },
    );
  }

  const ext = EXT_BY_MIME[file.type] ?? "bin";
  const path = `${folder}/${Date.now()}-${randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await supabase.storage
    .from("ratyverse-media")
    .upload(path, buffer, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data: publicData } = supabase.storage.from("ratyverse-media").getPublicUrl(path);
  return NextResponse.json({ url: publicData.publicUrl, path });
}
