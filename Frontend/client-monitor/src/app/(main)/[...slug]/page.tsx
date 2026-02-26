import { ALLOWED_ROUTES } from "@/constants/page-routes-constants";
import { redirect } from "next/navigation";

export default function DashboardCatchAll({
  params,
}: {
  params: { slug?: string[] };
}) {
  const slug = params.slug?.[0];
  if (!slug || !ALLOWED_ROUTES.includes(slug)) {
    redirect("/dashboard/general");
  }

  return <div>Страница: {slug}</div>;
}
