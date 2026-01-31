"use client";

import { Box, Heading, Theme } from "@chakra-ui/react";

export default function GeneralPage() {
  return (
    <Box display="flex" minH="100vh">
      <Box flex="1" p="4">
        <Heading>Dashboard Content</Heading>
        <p>Здесь будет основная область контента.</p>
      </Box>
    </Box>
  );
}
