import { Badge } from "@/components/ui/badge";

export function RoleBadge({ role }: { role: string }) {
  if (role !== "admin") return null;
  return (
    <Badge className="bg-brand-100 text-brand-700 hover:bg-brand-100">
      Instructor
    </Badge>
  );
}
