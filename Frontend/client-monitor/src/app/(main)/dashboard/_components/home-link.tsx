"use client";

import NextLink from "next/link";
import { ROUTE_DASHBOARD_GENERAL } from "@/constants/page-routes-constants";
import { Link } from "@chakra-ui/react";
import { HomeIcon } from "lucide-react";
import {
  sidebarHoverOnBgColor,
  sidebarHideIconSize,
  sidebarBorderRadius,
} from "@/constants/design/sidebar-design-constants";
import { Tooltip } from "@/components/ui/tooltip";

export default function HomeLink() {
  return (
    <Tooltip content="Главная">
      <NextLink href={ROUTE_DASHBOARD_GENERAL} passHref>
        <Link
          display="inline-flex"
          p={2}
          borderRadius={sidebarBorderRadius}
          alignItems="center"
          justifyContent="center"
          _hover={{ textDecoration: "none", bg: sidebarHoverOnBgColor }}
        >
          <HomeIcon size={sidebarHideIconSize} />
        </Link>
      </NextLink>
    </Tooltip>
  );
}
