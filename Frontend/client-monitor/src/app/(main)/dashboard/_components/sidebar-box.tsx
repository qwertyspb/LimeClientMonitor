"use client";

import {
  sidebarBorderRadius,
  sidebarHoverOnBgColor,
} from "@/constants/design/sidebar-design-constants";
import { Box, BoxProps } from "@chakra-ui/react";
import { ReactNode } from "react";

interface SidebarBoxProps extends BoxProps {
  children: ReactNode;
}

export function SidebarBox({ children, ...props }: SidebarBoxProps) {
  return (
    <Box
      borderRadius={sidebarBorderRadius}
      _hover={{ bg: sidebarHoverOnBgColor }}
      key={props.key}
      {...props}
    >
      {children}
    </Box>
  );
}
