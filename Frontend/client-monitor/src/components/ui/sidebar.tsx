"use client";

import { borderColor } from "@/constants/design";
import { Stack, Box, Link, Text, HStack } from "@chakra-ui/react";
import { LucideIcon } from "lucide-react";
import NextLink from "next/link";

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
      minH="100vh"
      p={4}
      borderRight="2px solid"
      borderColor={borderColor}
    >
      <Stack direction="column" align="start" gap={2}>
        {items.map((item) => (
          <Box
            _hover={{ bg: "gray.700" }}
            w="100%"
            borderRadius="md"
            key={item.href}
          >
            <NextLink key={item.href} href={item.href} passHref>
              <Link
                display="block"
                w="100%"
                _hover={{ textDecoration: "none" }}
                p={2}
                borderRadius="md"
              >
                <Stack direction={"row"} align={"center"} gap={2}>
                  {item.icon && <item.icon size={15} />}
                  <Text fontSize={"xs"}>{item.label}</Text>
                </Stack>
              </Link>
            </NextLink>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
