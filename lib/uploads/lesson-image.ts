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

  const blob = await put(`lesson-images/${Date.now()}-${file.name}`, file, {
    access: "public",
  });

  return { url: blob.url };
}
