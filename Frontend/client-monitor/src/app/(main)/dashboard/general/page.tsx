"use client";

import Sidebar from "@/components/ui/sidebar";
import { Box, Heading } from "@chakra-ui/react";

export default function Page() {
  const menuItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Tasks", href: "/dashboard/tasks" },
    { label: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <Box display="flex" minH="100vh">
      <Sidebar items={menuItems} />
      <Box flex="1" p="4">
        <Heading>Dashboard Content</Heading>
        <p>Здесь будет основная область контента.</p>
      </Box>
    </Box>
  );
}
