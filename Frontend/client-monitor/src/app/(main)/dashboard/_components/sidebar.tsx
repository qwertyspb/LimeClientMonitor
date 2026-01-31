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
      w="200px"
      h="100vh"
      p={4}
      borderRight="2px solid"
      borderColor={borderColor}
      bg={"gray.900"}
    >
      <Flex direction="column" h="100%">
        <Stack direction="column" gap={2} mt={-2}>
          {/* Хэдер */}
          <SidebarBox mb={2}>
            <NextLink href={ROUTE_DASHBOARD_GENERAL} passHref>
              <Link
                display="block"
                w="100%"
                p={3}
                borderRadius="md"
                bg="gray.800"
                _hover={{ textDecoration: "none", bg: "gray.700" }}
              >
                <Stack direction="row" align="center" justify="center" gap={2}>
                  <HomeIcon size={16} />
                  <Text fontSize="sm" fontWeight="bold" letterSpacing="wide">
                    Лайм-Монитор
                  </Text>
                </Stack>
              </Link>
            </NextLink>
          </SidebarBox>

          {/* Пункты меню */}
          {items.map((item) => (
            <SidebarBox key={item.href}>
              <NextLink href={item.href} passHref>
                <Link
                  display="block"
                  w="100%"
                  _hover={{ textDecoration: "none" }}
                  p={2}
                  borderRadius="md"
                >
                  <Stack direction="row" align="center" gap={2}>
                    {item.icon && <item.icon size={15} />}
                    <Text fontSize="xs" fontWeight="semibold">
                      {item.label}
                    </Text>
                  </Stack>
                </Link>
              </NextLink>
            </SidebarBox>
          ))}
        </Stack>

        {/* Футер */}
        <SidebarBox mt="auto">
          <Link
            href="https://www.limecreditgroup.ru/"
            display="block"
            w="100%"
            _hover={{ textDecoration: "none", bg: "gray.800" }}
            p={2}
            borderRadius="md"
            target="_blank"
            rel="noopener noreferrer"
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
