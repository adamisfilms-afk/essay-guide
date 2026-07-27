"use client";

import { useState } from "react";
import type { JSONContent } from "@tiptap/react";
import { savePage } from "@/app/(app)/admin/actions";
import { TiptapEditor } from "@/components/admin/tiptap-editor";
import { VideoEmbed } from "@/components/video-embed";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function PageEditorForm({
  chapterId,
  pageId,
  initialTitle,
  initialContent,
  initialVideoUrl,
}: {
  chapterId: string;
  pageId: string;
  initialTitle: string;
  initialContent: JSONContent;
  initialVideoUrl: string;
}) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState<JSONContent>(initialContent);
  const [videoUrl, setVideoUrl] = useState(initialVideoUrl);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSave() {
    setSaving(true);
    setMessage(null);
    // Tiptap's getJSON() return value isn't a fully "plain" object (likely
    // due to how ProseMirror constructs node attrs internally) — passed
    // directly, Next.js's Server Action argument serialization silently
    // drops nested attrs (e.g. an inserted image's src). A JSON round-trip
    // produces a genuinely plain object that survives the boundary intact.
    const plainContent = JSON.parse(JSON.stringify(content));
    const result = await savePage(chapterId, pageId, { title, content: plainContent, videoUrl });
    setSaving(false);
    setMessage(result.error ?? "Saved.");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="page-title">Lesson title</Label>
        <Input id="page-title" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="video-url">Video URL (YouTube or Vimeo, optional)</Label>
        <Input
          id="video-url"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="https://youtube.com/watch?v=..."
        />
        {videoUrl && <VideoEmbed url={videoUrl} title={title} className="mt-2 max-w-md" />}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Lesson content</Label>
        <TiptapEditor content={content} onChange={setContent} />
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving…" : "Save lesson"}
        </Button>
        {message && <p className="text-sm text-ink-600">{message}</p>}
      </div>
    </div>
  );
}
