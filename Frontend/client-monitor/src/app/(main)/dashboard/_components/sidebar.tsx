"use client";

import { borderColor } from "@/constants/design";
import { Stack, Box, Link, Text, Flex } from "@chakra-ui/react";
import { HomeIcon, LucideIcon } from "lucide-react";
import NextLink from "next/link";
import { SidebarBox } from "./sidebar-box";
import { ROUTE_DASHBOARD_GENERAL } from "@/constants/routes";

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
      bg="gray.900"
    >
      <Flex direction="column" h="100%">
        <Stack gap={1} mt={-3} ml={-2}>
          {/* Header */}
          <Box ml={-1} justifyContent="left" alignItems="center" display="flex">
            <NextLink href={ROUTE_DASHBOARD_GENERAL} passHref>
              <Link
                display="block"
                w="100%"
                p={2}
                borderRadius="md"
                _hover={{ textDecoration: "none", bg: "gray.700" }}
              >
                <HomeIcon size={23} />
              </Link>
            </NextLink>
          </Box>

          {/* Menu */}
          {items.map(({ href, icon: Icon, label }) => (
            <SidebarBox key={href}>
              <NextLink href={href} passHref>
                <Link
                  display="block"
                  w="100%"
                  p={2}
                  borderRadius="md"
                  _hover={{ textDecoration: "none" }}
                >
                  <Stack direction="row" align="center" gap={2}>
                    <Icon size={15} />
                    <Text fontSize="xs" fontWeight="semibold">
                      {label}
                    </Text>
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
            borderRadius="md"
            target="_blank"
            rel="noopener noreferrer"
            _hover={{ textDecoration: "none", bg: "gray.800" }}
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
