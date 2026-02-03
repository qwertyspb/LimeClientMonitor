import { ROUTE_DASHBOARD_GENERAL } from "@/constants/page-routes-constants";
import { redirect } from "next/navigation";

export default function Home() {
  redirect(ROUTE_DASHBOARD_GENERAL);
}
