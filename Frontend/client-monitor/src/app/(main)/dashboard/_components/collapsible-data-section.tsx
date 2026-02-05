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
import { HoverCardTooltip } from "./hover-card-tooltip";
import { CollapsibleSectionState } from "../_interfaces/collapsibleSectionState";
import { COLLAPSIBLE_SECTION_STORAGE_KEY } from "@/constants/design/storage-constants";
import { useSessionStorage } from "@/hooks/useSessionStorage";

export enum LoadState {
  Loading = "loading",
  Error = "error",
  Empty = "empty",
  Success = "success",
}

interface CollapsibleDataSectionProps {
  id: string;
  title: string;
  state: LoadState;
  children?: ReactNode;
  tooltipText?: string;
  emptyText?: string;
  errorText?: string;
}

export function CollapsibleDataSection({
  id,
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

  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_${id}`,
      {
        isOpen: false,
      },
    );

  return (
    <Box w="100%" p={2} bgColor="gray.700" borderRadius="md">
      <Collapsible.Root open={sectionState.isOpen}>
        <Flex alignItems="center" flex="1" gap={2}>
          <Collapsible.Trigger
            display="flex"
            gap="2"
            alignItems="center"
            cursor="pointer"
            onClick={() =>
              setSectionState({ ...sectionState, isOpen: !sectionState.isOpen })
            }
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
