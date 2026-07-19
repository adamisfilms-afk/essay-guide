import { generateHTML } from "@tiptap/html/server";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import type { JSONContent } from "@tiptap/react";

export function LessonContent({ content }: { content: JSONContent }) {
  const hasContent = Array.isArray(content?.content) && content.content.length > 0;
  if (!hasContent) {
    return <p className="text-sm text-ink-400">This lesson has no content yet.</p>;
  }

  const html = generateHTML(content, [StarterKit, Image]);

  return (
    <div
      className="prose prose-sm max-w-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
