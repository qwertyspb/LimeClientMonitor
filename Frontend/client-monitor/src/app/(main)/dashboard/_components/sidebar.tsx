"use client";

import { borderColor } from "@/constants/design/common-design-constants";
import { Stack, Box, Link, Text, Flex, Spacer } from "@chakra-ui/react";
import { LucideIcon } from "lucide-react";
import NextLink from "next/link";
import { SidebarBox } from "./sidebar-box";
import HomeLink from "./home-link";
import SidebarToggleButton from "./sidebar-toggle-button";
import {
  sidebarBgColor,
  sidebarBorderRadius,
  sidebarHideIconSize,
  sidebarHoverOnBgColor,
  sidebarOpenIconSize,
  sidebarTextStyle,
} from "@/constants/design/sidebar-design-constants";
import { Tooltip } from "@/components/ui/tooltip";

export interface SidebarItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface SidebarProps {
  items: SidebarItem[];
  collapsed?: boolean;
}

export default function Sidebar({ items, collapsed = false }: SidebarProps) {
  const width = collapsed ? "60px" : "200px";
  const justifyContent = collapsed ? "center" : "flex-start";

  return (
    <Box
      flex={`0 0 ${width}`}
      h="100vh"
      p={4}
      borderRight="2px solid"
      borderColor={borderColor}
      bg={sidebarBgColor}
      transition="width 0.2s"
    >
      <Flex direction="column" h="100%">
        <Stack gap={1} mt={-3} ml={-2}>
          {/* Header */}
          <Stack direction="row" align="center">
            <SidebarBox display="flex" width="auto">
              <HomeLink />
            </SidebarBox>

            {!collapsed && (
              <SidebarBox display="flex" ml="auto">
                <SidebarToggleButton collapsed={collapsed} />
              </SidebarBox>
            )}
          </Stack>

          {/* Menu */}
          {items.map(({ href, icon: Icon, label }) => (
            <SidebarBox key={href}>
              <NextLink href={href} passHref>
                <Link
                  display="flex"
                  alignItems="center"
                  justifyContent={justifyContent}
                  w="100%"
                  p={2}
                  borderRadius={sidebarBorderRadius}
                  _hover={{ textDecoration: "none", bg: sidebarHoverOnBgColor }}
                >
                  {collapsed ? (
                    <Tooltip content={label}>
                      <Icon size={sidebarHideIconSize} />
                    </Tooltip>
                  ) : (
                    <Flex align="center" gap={2}>
                      <Icon size={sidebarOpenIconSize} />
                      <Text {...sidebarTextStyle}>{label}</Text>
                    </Flex>
                  )}
                </Link>
              </NextLink>
            </SidebarBox>
          ))}
        </Stack>

        {/* Footer */}
        {!collapsed && (
          <SidebarBox mt="auto">
            <Link
              href="https://www.limecreditgroup.ru/"
              display="flex"
              justifyContent={justifyContent}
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
        )}
      </Flex>
    </Box>
  );
}
