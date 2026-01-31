"use client";

import { borderColor } from "@/constants/design/common-design-constants";
import { Stack, Box, Link, Text, Flex, Spacer } from "@chakra-ui/react";
import { HomeIcon, LucideIcon } from "lucide-react";
import NextLink from "next/link";
import { SidebarBox } from "./sidebar-box";
import { ROUTE_DASHBOARD_GENERAL } from "@/constants/routes-constants";
import HomeButton from "./home-button";
import SidebarToggleButton from "./sidebar-toggle-button";
import {
  sidebarBgColor,
  sidebarBorderRadius,
  sidebarHoverOnBgColor,
  sidebarOpenIconSize,
  sidebarTextStyle,
} from "@/constants/design/sidebar-design-constants";

export interface SidebarItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface SidebarProps {
  items: SidebarItem[];
}

export default function Sidebar({ items }: SidebarProps) {
  return (
    <Box
      flex="0 0 200px"
      h="100vh"
      p={4}
      borderRight="2px solid"
      borderColor={borderColor}
      bg={sidebarBgColor}
    >
      <Flex direction="column" h="100%">
        <Stack gap={1} mt={-3} ml={-2}>
          {/* Header */}
          <Stack direction="row" align="center">
            <Box ml={-1} display="flex">
              <HomeButton />
            </Box>

            <Spacer />

            <Box ml={-1} display="flex">
              <SidebarToggleButton />
            </Box>
          </Stack>

          {/* Menu */}
          {items.map(({ href, icon: Icon, label }) => (
            <SidebarBox key={href}>
              <NextLink href={href} passHref>
                <Link
                  display="block"
                  w="100%"
                  p={2}
                  borderRadius={sidebarBorderRadius}
                  _hover={{ textDecoration: "none" }}
                >
                  <Stack direction="row" align="center" gap={2}>
                    <Icon size={sidebarOpenIconSize} />
                    <Text {...sidebarTextStyle}>{label}</Text>
                  </Stack>
                </Link>
              </NextLink>
            </SidebarBox>
          ))}
        </Stack>

        {/* Footer */}
        <SidebarBox mt="auto">
          <Link
            href="https://www.limecreditgroup.ru/"
            display="block"
            w="100%"
            p={2}
            borderRadius={sidebarBorderRadius}
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ textDecoration: "none", bg: sidebarHoverOnBgColor }}
          >
            <img
              src="https://static.tildacdn.com/tild3865-6563-4663-b232-363039353262/Group_95.svg"
              alt="Lime Credit Group"
            />
          </Link>
        </SidebarBox>
      </Flex>
    </Box>
  );
}
