"use client";

import { Providers } from "@/components/ui/providers";
import Sidebar, {
  SidebarItem,
} from "@/app/(main)/dashboard/_components/sidebar";
import { backgroundColor } from "@/constants/design/common-design-constants";
import {
  ROUTE_DASHBOARD_APPLICATIONS,
  ROUTE_DASHBOARD_PAYMENTS,
  ROUTE_DASHBOARD_PDN,
  ROUTE_DASHBOARD_RECEIPTS,
} from "@/constants/page-routes-constants";
import { Box, Theme } from "@chakra-ui/react";
import {
  FileUserIcon,
  ReceiptRussianRubleIcon,
  RussianRubleIcon,
  WeightTildeIcon,
} from "lucide-react";
import { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  const menuItems: SidebarItem[] = [
    {
      label: "Заявки и одобрения",
      href: ROUTE_DASHBOARD_APPLICATIONS,
      icon: FileUserIcon,
    },
    {
      label: "Платежи",
      href: ROUTE_DASHBOARD_PAYMENTS,
      icon: RussianRubleIcon,
    },
    {
      label: "Чеки",
      href: ROUTE_DASHBOARD_RECEIPTS,
      icon: ReceiptRussianRubleIcon,
    },
    {
      label: "ПДН",
      href: ROUTE_DASHBOARD_PDN,
      icon: WeightTildeIcon,
    },
  ];

  return (
    <Providers>
      <Theme appearance="dark" background={backgroundColor}>
        <Box display="flex" minH="100vh" w="100vw" overflowX="hidden">
          <Sidebar items={menuItems} />
          <Box flex="1" p="4" minWidth={0}>
            {children}
          </Box>
        </Box>
      </Theme>
    </Providers>
  );
}
