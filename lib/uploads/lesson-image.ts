import "server-only";
import { put } from "@vercel/blob";

const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];

export async function uploadLessonImage(file: File): Promise<{ url: string } | { error: string }> {
  if (!file || file.size === 0) {
    return { error: "Choose an image to upload." };
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { error: "Only PNG, JPEG, WEBP, or GIF images are accepted." };
  }

  // Lesson images need a public URL, but the default Blob store
  // (BLOB_READ_WRITE_TOKEN) is private, used for essay uploads. A
  // separate public store holds lesson images instead.
  const blob = await put(`lesson-images/${Date.now()}-${file.name}`, file, {
    access: "public",
    token: process.env.BLOB_PUBLIC_READ_WRITE_TOKEN,
  });

  return { url: blob.url };
}
