"use client";

import {
  Box,
  Collapsible,
  Flex,
  Image,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";
import { LuChevronRight } from "react-icons/lu";
import { ReactNode } from "react";
import { Tooltip } from "@/components/ui/tooltip";
import { HoverCardTooltip } from "./hover-card-tooltip";

export enum LoadState {
  Loading = "loading",
  Error = "error",
  Empty = "empty",
  Success = "success",
}

interface CollapsibleDataSectionProps {
  title: string;
  state: LoadState;
  children?: ReactNode;
  tooltipText?: string;
  emptyText?: string;
  errorText?: string;
}

export function CollapsibleDataSection({
  title,
  state,
  children,
  tooltipText,
  emptyText = "Нет данных",
  errorText = "Произошла ошибка",
}: CollapsibleDataSectionProps) {
  let content: ReactNode;

  switch (state) {
    case "loading":
      content = (
        <Box display="flex" alignItems="center" gap={2}>
          <Spinner size="sm" />
          <Box>Обновление...</Box>
        </Box>
      );
      break;
    case "error":
      content = errorText;
      break;
    case "empty":
      content = emptyText;
      break;
    case "success":
      content = children;
      break;
  }

  const defaultOpen = true;

  return (
    <Box
      w="100%"
      maxW={{ base: "100%", md: "80%" }}
      p={2}
      bgColor="gray.600"
      borderRadius="md"
    >
      <Collapsible.Root defaultOpen={defaultOpen}>
        <Flex alignItems="center" flex="1" gap={2}>
          <Collapsible.Trigger
            display="flex"
            gap="2"
            alignItems="center"
            cursor="pointer"
          >
            <Collapsible.Indicator
              transition="transform 0.2s"
              _open={{ transform: "rotate(90deg)" }}
            >
              <LuChevronRight />
            </Collapsible.Indicator>
            <Text mb="1px" whiteSpace="nowrap" flexShrink={0}>
              {title}
            </Text>
          </Collapsible.Trigger>
          {tooltipText && (
            <HoverCardTooltip description={tooltipText}>
              <Image
                src="../info.svg"
                alt="info"
                boxSize="18px"
                flexShrink={0}
                mt="2px"
                _hover={{ cursor: "pointer", color: "white" }}
              />
            </HoverCardTooltip>
          )}
        </Flex>

        <Collapsible.Content>
          <Stack
            padding="4"
            borderWidth="2px"
            borderRadius="md"
            mt="2"
            borderColor="gray.400"
          >
            {content}
          </Stack>
        </Collapsible.Content>
      </Collapsible.Root>
    </Box>
  );
}
