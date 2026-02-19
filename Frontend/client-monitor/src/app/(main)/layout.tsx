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
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { SidebarState } from "./dashboard/_interfaces/sidebarState";
import { SIDEBAR_STORAGE_KEY } from "@/constants/design/storage-constants";

const menuItems: SidebarItem[] = [
  {
    label: "Заявки",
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

export default function MainLayout({ children }: { children: ReactNode }) {
  const [sidebarState, setSidebarState] = useLocalStorage<SidebarState>(
    SIDEBAR_STORAGE_KEY,
    { isOpen: true },
  );

  const width = sidebarState?.isOpen ? "200px" : "60px";

  return (
    <Providers>
      <Theme appearance="dark" background={backgroundColor}>
        <Box minH="100vh" w="100vw" overflowX="hidden">
          <Sidebar
            items={menuItems}
            sidebarState={sidebarState}
            setSidebarState={setSidebarState}
          />
          <Box
            ml={width}
            transition="margin-left 0.25s ease"
            p="4"
            minH="100vh"
          >
            {children}
          </Box>
        </Box>
      </Theme>
    </Providers>
  );
}
