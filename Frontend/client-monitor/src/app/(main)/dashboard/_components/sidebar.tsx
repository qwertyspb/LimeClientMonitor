"use client";

import { borderColor } from "@/constants/design/common-design-constants";
import { Stack, Box, Link, Text, Flex, Image } from "@chakra-ui/react";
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
import { SidebarState } from "../_interfaces/sidebarState";
import { SIDEBAR_STORAGE_KEY } from "@/constants/design/storage-constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useHydrated } from "@/hooks/useHydrated";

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
  const [sidebarState, setSidebarState] = useLocalStorage<SidebarState>(
    SIDEBAR_STORAGE_KEY,
    { isOpen: true },
  );

  // Пока не загрузили состояние — ничего не показываем
  const hydrated = useHydrated();
  if (!hydrated || sidebarState === null) return null;

  const width = sidebarState.isOpen ? "200px" : "60px";
  const justifyContent = sidebarState.isOpen ? "flex-start" : "center";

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
              {!sidebarState.isOpen ? (
                <SidebarToggleButton
                  sidebarState={sidebarState}
                  setSidebarState={setSidebarState}
                />
              ) : (
                <HomeLink />
              )}
            </SidebarBox>

            {sidebarState.isOpen && (
              <SidebarBox display="flex" ml="auto">
                <SidebarToggleButton
                  sidebarState={sidebarState}
                  setSidebarState={setSidebarState}
                />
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

        {/* Footer */}
        {sidebarState.isOpen && (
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
              <Stack direction="row">
                <Box w="20px" h="20px" flexShrink={0}>
                  <Image
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB8AAAAgCAMAAADdXFNzAAABNVBMVEVHcExzsTU7biQmbU9cPoFsqTFopzE0cTFdhGporUePe69zsjVkpCwljZE9nX2GU7WRX8BvqzRzsTVWiydZp1k5dUcnakJBfi4XbWpEdiIVgp+PS8KZUM1nTIlkWHlcjStqry4QhrFxszIQh7M9cyAhenWRXb9nrUeUTciPd7d7pFmBmHITYFFsNppcjStqc2lWZ0x0sjZxtDIQiLNmqCyZUs1hnCtoojJssi9YkyhtqjJyrjSTZ8AqbD9CnnWPebWWTcwXf5UYjKopk5OXW8chc2dPoWERgahJgyaNUsBrWoVkrUtaqVc0mYZ2VJpnfVpeZ11+omEdfYQejZ0bZk5ihEVqrT9zsDtmYHh4qUuFjI5dW2dSZ0VMbzKGgpyAk3qAWKs9gEB5X50adoBnk0E1h2JppVnC5Vr+AAAAMXRSTlMAtmT+/pJR/hQrG9PEyDz8jjemiAZtnPyZgGi71cKT1eut69u6+qWtR++U7cyz67i39URT8gAAAiBJREFUKJFlk2df4kAQxhdyIUgT6dJU9KzXEiC5IElEICAdjl4P1O//FW5mgxK450V+M/t/Jjs7mxDyKXv04jKdTl9eRO3kf3ncz89pqkql4PYc0IC7WPyzNVQKhdeiO7BXrDabaNiW917LTdVjxqphQAeU976Wy+rOcKTrqvrO9Pv9b6FIxF3o9cpl5l3Xj7a80dDXiqIwwW0ehXKG0RsNI72przlOUUKmfiIMo+iN+g19+zDMgYLErKCirOv1Ie5gqVar4TCtPrHwPG85wTCkcPXhyAKRLMtgwDUfb8iHCccNRzxPiE1G2fBF/IewzMpJENkIK4oZUYQFG78T2ilniSsDckHuNHEn5FcSDc6R++EGeLNg+qfIU+Q3ygrH3ONwMGtOEASe8swhf0QuoEgKHplT2M9EH3OQ+wWoTBEn8itTf0Al7NeVA7kIy/OCVMXhGRCoJOIIJWycpcfOLaABwiJEKvvxBt4gEm2472iyWOBIWYSiLGM3pD14E+ncfKNJdzH/Rb9g9uzHmZ9+vT/b7cFAxpuwT7rd9ryT3Lvf5LjTmQ8m1HrfXa3mnXHChBO18WzW7t4b2cNq2pnVNhuv8V/Yk19A4+nqYeu2T5dL4H+PX45j3xMIWxtNW04/fqOAY6nVai3gT0/ZbKlUyuc1kGO3n+NOA/5CeRZ5XrszYZA338Jy5NTgJQdyXH/ybOnacYhRt95YPB6PeW9Na/8ApUWB8Iud1VwAAAAASUVORK5CYII="
                    alt="Lime Credit Group"
                    maxW="100%"
                    maxH="20px"
                    objectFit="contain"
                    onError={(e) => {
                      // @ts-ignore
                      e.currentTarget.src = "/info.svg";
                    }}
                  />
                </Box>

                <Text fontWeight={sidebarTextStyle.fontWeight} fontSize="sm">
                  Lime Credit Group
                </Text>
              </Stack>
            </Link>
          </SidebarBox>
        )}
      </Flex>
    </Box>
  );
}
