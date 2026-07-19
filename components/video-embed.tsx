function parseEmbedSrc(url: string): string | null {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtube.com") || parsed.hostname.includes("youtu.be")) {
      const id =
        parsed.hostname.includes("youtu.be")
          ? parsed.pathname.slice(1)
          : parsed.searchParams.get("v") ?? parsed.pathname.split("/embed/")[1];
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }

    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }

    return null;
  } catch {
    return null;
  }
}

export function VideoEmbed({
  youtubeId,
  url,
  title,
  className,
}: {
  youtubeId?: string;
  url?: string;
  title: string;
  className?: string;
}) {
  const src = youtubeId
    ? `https://www.youtube-nocookie.com/embed/${youtubeId}`
    : url
      ? parseEmbedSrc(url)
      : null;

  if (!src) return null;

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-lg bg-surface-2 shadow-sm ${className ?? ""}`}
    >
      <iframe
        className="absolute inset-0 h-full w-full"
        src={src}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
