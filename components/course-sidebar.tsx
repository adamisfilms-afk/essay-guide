"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckIcon, MenuIcon } from "lucide-react";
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

function SidebarNav({
  outline,
  activePageId,
}: {
  outline: CourseOutline;
  activePageId: string;
}) {
  return (
    <nav className="flex flex-col gap-4">
      {outline.chapters.map((chapter) => (
        <div key={chapter.id} className="flex flex-col gap-1">
          <p className="px-2 text-sm font-medium text-ink-900">{chapter.title}</p>
          {chapter.pages.map((page) => (
            <Link
              key={page.id}
              href={`/course/${chapter.id}/${page.id}`}
              className={cn(
                "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-700",
                page.id === activePageId && "bg-brand-50 text-brand-700"
              )}
            >
              <CheckIcon
                className={cn("size-3.5 shrink-0", page.completed ? "text-brand-600" : "text-transparent")}
              />
              {page.title}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

export function CourseSidebar({ outline }: { outline: CourseOutline }) {
  const pathname = usePathname();
  const activePageId = pathname.split("/").pop() ?? "";

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-line bg-surface-2 p-4 lg:block">
        <SidebarNav outline={outline} activePageId={activePageId} />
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
              <SidebarNav outline={outline} activePageId={activePageId} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
