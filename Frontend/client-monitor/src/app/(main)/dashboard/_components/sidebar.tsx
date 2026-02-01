"use client";

import { borderColor } from "@/constants/design/common-design-constants";
import { Stack, Box, Link, Text, Flex, useDisclosure } from "@chakra-ui/react";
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
import { SidebarStorageState } from "../_interfaces/sidebarStorageState";
import { sidebarStorageKey } from "@/constants/design/storage-constants";

export interface SidebarItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface SidebarProps {
  items: SidebarItem[];
  collapsed?: boolean;
}

export default function Sidebar({ items }: SidebarProps) {
  const sidebarStorageStateString = localStorage.getItem(sidebarStorageKey);
  const sidebarStorageState: SidebarStorageState = sidebarStorageStateString
    ? JSON.parse(sidebarStorageStateString)
    : { isOpen: true };

  const { open, setOpen } = useDisclosure({
    defaultOpen: sidebarStorageState.isOpen,
  });

  const width = open ? "200px" : "60px";
  const justifyContent = open ? "flex-start" : "center";

  return (
    <Box
      flex={`0 0 ${width}`}
      h="100vh"
      p={4}
      borderRight="2px solid"
      borderColor={borderColor}
      bg={sidebarBgColor}
      transition="width 0.25s ease"
    >
      <Flex direction="column" h="100%">
        <Stack gap={1} mt={-3} ml={-2}>
          {/* Header */}
          <Stack direction="row" align="center">
            <SidebarBox display="flex" width="auto">
              {!open ? (
                <SidebarToggleButton open={open} setOpen={setOpen} />
              ) : (
                <HomeLink />
              )}
            </SidebarBox>

            {open && (
              <SidebarBox display="flex" ml="auto">
                <SidebarToggleButton open={open} setOpen={setOpen} />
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
                  {!open ? (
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
        {open && (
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
