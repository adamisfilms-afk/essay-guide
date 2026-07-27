import { getSession } from "@/lib/auth/session";
import { getCourseOutline } from "@/lib/lms/progress";
import { CourseSidebar } from "@/components/course-sidebar";

export default async function CourseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  const outline = await getCourseOutline(session!.sub);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col lg:h-[calc(100vh-4rem)] lg:flex-row lg:overflow-hidden">
      <CourseSidebar outline={outline} />
      <main className="flex-1 lg:overflow-y-auto">{children}</main>
    </div>
  );
}
