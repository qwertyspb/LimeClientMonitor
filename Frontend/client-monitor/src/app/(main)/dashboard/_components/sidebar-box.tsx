"use client";

import { Box, BoxProps } from "@chakra-ui/react";
import { ReactNode } from "react";

// простая обёртка для SidebarItem
interface SidebarBoxProps extends BoxProps {
  children: ReactNode;
}

export function SidebarBox({ children, ...props }: SidebarBoxProps) {
  return (
    <Box
      w="100%"
      borderRadius="md"
      _hover={{ bg: "gray.800" }}
      key={props.key}
      {...props} // передаем остальные props дальше
    >
      {children}
    </Box>
  );
}
