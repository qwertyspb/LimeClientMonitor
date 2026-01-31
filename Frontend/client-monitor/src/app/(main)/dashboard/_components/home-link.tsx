"use client";

import NextLink from "next/link";
import { ROUTE_DASHBOARD_GENERAL } from "@/constants/routes-constants";
import { Link } from "@chakra-ui/react";
import { HomeIcon } from "lucide-react";
import {
  sidebarHoverOnBgColor,
  sidebarHideIconSize,
  sidebarBorderRadius,
} from "@/constants/design/sidebar-design-constants";

export default function HomeLink() {
  return (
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
  );
}
