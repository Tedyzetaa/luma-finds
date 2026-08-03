import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, PRODUTOS_BUCKET } from "@/lib/supabase";

// Receives a file via multipart/form-data (field "file") and uploads it to
// the public Supabase Storage bucket, returning the public URL for the
// product image field. Protected in middleware.ts (admin-only).

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const TAMANHO_MAXIMO = 5 * 1024 * 1024; // 5MB

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ erro: "No file was sent." }, { status: 400 });
  }

  if (!TIPOS_PERMITIDOS.includes(file.type)) {
    return NextResponse.json(
      { erro: "Invalid format. Use JPG, PNG, WEBP, or GIF." },
      { status: 400 }
    );
  }

  if (file.size > TAMANHO_MAXIMO) {
    return NextResponse.json(
      { erro: "File too large. Limit is 5MB." },
      { status: 400 }
    );
  }

  const extensao = file.name.split(".").pop() || "jpg";
  const nomeArquivo = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${extensao}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await supabaseAdmin.storage
    .from(PRODUTOS_BUCKET)
    .upload(nomeArquivo, buffer, {
      contentType: file.type,
      upsert: false
    });

  if (error) {
    console.error(error);
    return NextResponse.json(
      { erro: "Unable to upload the image." },
      { status: 500 }
    );
  }

  const { data: publicUrlData } = supabaseAdmin.storage
    .from(PRODUTOS_BUCKET)
    .getPublicUrl(nomeArquivo);

  return NextResponse.json({ url: publicUrlData.publicUrl }, { status: 201 });
}
