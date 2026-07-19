import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getNextIncompletePage } from "@/lib/lms/progress";

export default async function CourseIndexPage() {
  const session = await getSession();
  const next = await getNextIncompletePage(session!.sub);

  if (!next) {
    redirect("/dashboard");
  }

  redirect(`/course/${next.chapterId}/${next.pageId}`);
}
