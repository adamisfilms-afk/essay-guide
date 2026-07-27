"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CheckIcon, ChevronDownIcon, ChevronRightIcon, HomeIcon, MenuIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { CourseOutline } from "@/lib/lms/progress";

function ChapterBadge({ completed, position }: { completed: boolean; position: number }) {
  return (
    <span
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
        completed ? "bg-brand-500 text-ink-900" : "bg-surface-2 text-ink-600 ring-1 ring-line"
      )}
    >
      {completed ? <CheckIcon className="size-3.5" /> : position}
    </span>
  );
}

function SidebarNav({
  outline,
  activePageId,
  expandedChapterId,
  onToggleChapter,
}: {
  outline: CourseOutline;
  activePageId: string;
  expandedChapterId: string | null;
  onToggleChapter: (chapterId: string) => void;
}) {
  return (
    <nav className="flex flex-col gap-4">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
      >
        <HomeIcon className="size-4" />
        Home
      </Link>

      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1 px-2 text-xs font-semibold tracking-wide text-ink-400 uppercase">
          <ChevronDownIcon className="size-3.5" />
          Course Materials
        </div>

        <div className="flex flex-col gap-0.5">
          {outline.chapters.map((chapter) => {
            const isExpanded = chapter.id === expandedChapterId;
            return (
              <div key={chapter.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => onToggleChapter(chapter.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium transition-colors",
                    isExpanded ? "bg-brand-50 text-brand-700" : "text-ink-800 hover:bg-brand-50 hover:text-brand-700"
                  )}
                >
                  <ChapterBadge completed={chapter.completed} position={chapter.position + 1} />
                  <span className="flex-1">{chapter.title}</span>
                  {isExpanded ? (
                    <ChevronDownIcon className="size-3.5 shrink-0 text-ink-400" />
                  ) : (
                    <ChevronRightIcon className="size-3.5 shrink-0 text-ink-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="ml-3 flex flex-col gap-0.5 border-l border-line pl-3 py-1">
                    {chapter.pages.map((page) => {
                      const isActive = page.id === activePageId;
                      return (
                        <Link
                          key={page.id}
                          href={`/course/${chapter.id}/${page.id}`}
                          className={cn(
                            "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                            isActive
                              ? "bg-brand-50 font-medium text-brand-700"
                              : "text-ink-600 hover:bg-brand-50 hover:text-brand-700"
                          )}
                        >
                          <span className="flex-1">{page.title}</span>
                          {page.completed && <CheckIcon className="size-3.5 shrink-0 text-brand-600" />}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

function findActiveChapterId(outline: CourseOutline, activePageId: string) {
  return outline.chapters.find((c) => c.pages.some((p) => p.id === activePageId))?.id ?? null;
}

export function CourseSidebar({ outline }: { outline: CourseOutline }) {
  const pathname = usePathname();
  const activePageId = pathname.split("/").pop() ?? "";
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(() =>
    findActiveChapterId(outline, activePageId) ?? outline.chapters[0]?.id ?? null
  );

  function handleToggleChapter(chapterId: string) {
    setExpandedChapterId((prev) => (prev === chapterId ? null : chapterId));
  }

  return (
    <>
      <aside className="hidden w-72 shrink-0 border-r border-line bg-surface-2 p-4 lg:block lg:h-full lg:overflow-y-auto">
        <SidebarNav
          outline={outline}
          activePageId={activePageId}
          expandedChapterId={expandedChapterId}
          onToggleChapter={handleToggleChapter}
        />
      </aside>

      <div className="border-b border-line bg-surface-2 p-2 lg:hidden">
        <Sheet>
          <SheetTrigger render={<Button variant="ghost" size="sm" />}>
            <MenuIcon className="size-4" />
            Lessons
          </SheetTrigger>
          <SheetContent side="left" className="w-3/4 gap-0 overflow-y-auto p-4">
            <SheetHeader className="p-0">
              <SheetTitle className="font-display text-lg">Lessons</SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <SidebarNav
                outline={outline}
                activePageId={activePageId}
                expandedChapterId={expandedChapterId}
                onToggleChapter={handleToggleChapter}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
