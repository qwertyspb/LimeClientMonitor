import {
  ALLOWED_ROUTES,
  ROUTE_DASHBOARD_APPLICATIONS,
  ROUTE_DASHBOARD_GENERAL,
  ROUTE_DASHBOARD_PAYMENTS,
  ROUTE_DASHBOARD_PDN,
  ROUTE_DASHBOARD_RECEIPTS,
} from "@/constants/page-routes-constants";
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
