"use client";

import { Stack, Box, Link, Text } from "@chakra-ui/react";
import NextLink from "next/link";

interface SidebarProps {
  items: { label: string; href: string }[];
}

export default function Sidebar({ items }: SidebarProps) {
  return (
    <Box
      w="250px"
      minH="100vh"
      bg="gray.100"
      p={4}
      borderRight="1px solid"
      borderColor="gray.200"
    >
      <Stack direction="column" align="start" gap={3}>
        {items.map((item) => (
          <NextLink key={item.href} href={item.href} passHref>
            <Link
              w="100%"
              _hover={{ textDecoration: "none", bg: "gray.200" }}
              p={2}
              borderRadius="md"
            >
              <Text>{item.label}</Text>
            </Link>
          </NextLink>
        ))}
      </Stack>
    </Box>
  );
}
