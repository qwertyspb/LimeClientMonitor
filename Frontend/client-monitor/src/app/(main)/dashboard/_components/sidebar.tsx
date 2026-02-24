"use client";

import { borderColor } from "@/constants/design/common-design-constants";
import { Stack, Box, Link, Text, Flex, Image, Spacer } from "@chakra-ui/react";
import { LogOutIcon, LucideIcon } from "lucide-react";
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
import { SidebarState } from "../_interfaces/sidebarState";
import { useHydrated } from "@/hooks/useHydrated";
import { useAuth } from "@/components/ui/auth-provider";

export interface SidebarItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface SidebarProps {
  items: SidebarItem[];
  sidebarState: SidebarState;
  setSidebarState: (state: SidebarState) => void;
}

export default function Sidebar({
  items,
  sidebarState,
  setSidebarState,
}: SidebarProps) {
  // Пока не загрузили состояние — ничего не показываем
  const hydrated = useHydrated();
  if (!hydrated || sidebarState === null) return null;

  const width = sidebarState.isOpen ? "200px" : "60px";
  const justifyContent = sidebarState.isOpen ? "flex-start" : "center";

  const { logout } = useAuth();

  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      w={width}
      h="100vh"
      borderRight="2px solid"
      borderColor={borderColor}
      bg={sidebarBgColor}
      transition="width 0.25s ease"
      zIndex={1000}
    >
      <Flex direction="column" h="100%" p={3}>
        <Stack gap={1} mt={-3} ml={-1}>
          {/* Header */}
          {sidebarState.isOpen ? (
            <Flex align="center" justify="space-between" w="100%">
              {/* Home */}
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                w="40px"
                h="40px"
                borderRadius={sidebarBorderRadius}
                _hover={{ bg: sidebarHoverOnBgColor }}
                cursor="pointer"
              >
                <NextLink href="/" passHref>
                  <Link
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    w="100%"
                    h="100%"
                  >
                    <HomeLink />
                  </Link>
                </NextLink>
              </Box>

              {/* Toggle */}
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                w="40px"
                h="40px"
                borderRadius={sidebarBorderRadius}
                _hover={{ bg: sidebarHoverOnBgColor }}
                cursor="pointer"
                onClick={() =>
                  setSidebarState({
                    ...sidebarState,
                    isOpen: !sidebarState.isOpen,
                  })
                }
              >
                <SidebarToggleButton
                  sidebarState={sidebarState}
                  setSidebarState={setSidebarState}
                />
              </Box>
            </Flex>
          ) : (
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              w="40px"
              h="40px"
              borderRadius={sidebarBorderRadius}
              _hover={{ bg: sidebarHoverOnBgColor }}
              cursor="pointer"
              onClick={() =>
                setSidebarState({
                  ...sidebarState,
                  isOpen: !sidebarState.isOpen,
                })
              }
            >
              <SidebarToggleButton
                sidebarState={sidebarState}
                setSidebarState={setSidebarState}
              />
            </Box>
          )}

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
                  {!sidebarState.isOpen ? (
                    <Tooltip
                      content={label}
                      positioning={{ placement: "right" }}
                    >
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

        <Spacer />

        <SidebarBox
          display="flex"
          alignItems="center"
          justifyContent={justifyContent}
          cursor="pointer"
          onClick={logout}
          w="100%"
          p={2}
          borderRadius={sidebarBorderRadius}
          _hover={{ textDecoration: "none", bg: sidebarHoverOnBgColor }}
        >
          {!sidebarState.isOpen ? (
            <Tooltip content="Выйти" positioning={{ placement: "right" }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexShrink={0}
              >
                <LogOutIcon size={sidebarHideIconSize} />
              </Box>
            </Tooltip>
          ) : (
            <Flex align="center" gap={2}>
              <Box flexShrink={0}>
                <LogOutIcon size={sidebarOpenIconSize} />
              </Box>
              <Text {...sidebarTextStyle}>Выйти</Text>
            </Flex>
          )}
        </SidebarBox>
      </Flex>
    </Box>
  );
}
