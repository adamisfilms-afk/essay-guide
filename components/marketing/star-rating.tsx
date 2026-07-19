import { StarIcon } from "lucide-react";

export function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={
            i < count
              ? "size-4 fill-star text-star"
              : "size-4 fill-transparent text-line"
          }
        />
      ))}
    </div>
  );
}
