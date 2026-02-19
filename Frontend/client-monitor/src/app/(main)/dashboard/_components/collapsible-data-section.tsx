"use client";

import {
  Box,
  Collapsible,
  Flex,
  Icon,
  IconButton,
  Spacer,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";
import { LuChevronRight } from "react-icons/lu";
import { ReactNode, useState } from "react";
import { CollapsibleSectionState } from "../_interfaces/collapsibleSectionState";
import { CalendarSearch, Info, RefreshCcw } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { CustomPopover } from "@/components/ui/popover";
import DateRangePicker from "@/components/ui/date-range-picker";
import { DateRangePickerState } from "../_interfaces/dateRangePickerState";

export enum DataLoadState {
  Loading = "loading",
  Error = "error",
  Empty = "empty",
  Success = "success",
}

interface CollapsibleDataSectionProps {
  title: string;
  dataLoadState: DataLoadState;
  children?: ReactNode;
  tooltipText?: string;
  emptyText?: string;
  errorText?: string;
  onRefresh: (updateDatePickerState: DateRangePickerState | null) => void;
  sectionState: CollapsibleSectionState;
  setSectionState: (state: CollapsibleSectionState) => void;
}

export function CollapsibleDataSection({
  title,
  dataLoadState,
  children,
  tooltipText,
  onRefresh,
  sectionState,
  setSectionState,
  emptyText = "Нет данных",
  errorText = "Произошла ошибка",
}: CollapsibleDataSectionProps) {
  const [isDateRangePickerOpen, setIsDateRangePickerOpen] = useState(false);
  const [isDateRangeValid, setIsDateRangeValid] = useState(false);

  let content: ReactNode;

  switch (dataLoadState) {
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

  const shouldHighlightCalendar =
    sectionState.isOpen && !isDateRangePickerOpen && !isDateRangeValid;

  const onDatePickerSubmit = (updateDatePickerState: DateRangePickerState) => {
    setSectionState({
      ...sectionState,
      dateRangePickerState: updateDatePickerState,
    });

    setIsDateRangePickerOpen(false);
    onRefresh(updateDatePickerState);
  };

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
            <Box minW={0} maxW={{ base: "250px", md: "100%" }}>
              <Text
                mb="1px"
                overflow={{ base: "hidden", md: "visible" }}
                whiteSpace={{ base: "nowrap", md: "normal" }}
                textOverflow={{ base: "ellipsis", md: "clip" }}
              >
                {title}
              </Text>
            </Box>
          </Collapsible.Trigger>

          {tooltipText && (
            <Tooltip
              content={tooltipText}
              openDelay={600}
              positioning={{ placement: "right" }}
            >
              <Icon
                as={Info}
                boxSize="17px"
                color="gray.400"
                mt="2px"
                _hover={{
                  boxSize: "18px",
                  cursor: "pointer",
                  color: "white",
                }}
              />
            </Tooltip>
          )}

          <Spacer />

          {sectionState.isOpen && (
            <CustomPopover.Root
              open={isDateRangePickerOpen}
              onOpenChange={(e) => setIsDateRangePickerOpen(e.open)}
              positioning={{ placement: "bottom-start" }}
            >
              <CustomPopover.Trigger asChild>
                <IconButton
                  size="2xl"
                  aria-label="Указать даты"
                  variant="ghost"
                  mt="2px"
                  color={shouldHighlightCalendar ? "red.500" : "gray.300"}
                  bg={
                    shouldHighlightCalendar
                      ? "rgba(221, 52, 33, 0.23)"
                      : "transparent"
                  }
                  _hover={{
                    color: "white",
                    bg: "gray.600",
                  }}
                  _active={{
                    bg: "gray.500",
                  }}
                >
                  <CalendarSearch />
                </IconButton>
              </CustomPopover.Trigger>

              <CustomPopover.Content w="400px">
                <DateRangePicker
                  dateRangePickerState={sectionState.dateRangePickerState}
                  onSubmit={onDatePickerSubmit}
                  onValidityChange={setIsDateRangeValid}
                />
              </CustomPopover.Content>
            </CustomPopover.Root>
          )}

          {sectionState.isOpen && (
            <Tooltip
              content="Обновить"
              openDelay={1000}
              positioning={{ placement: "bottom" }}
            >
              <IconButton
                aria-label="Обновить"
                variant="ghost"
                size="2xl"
                color="gray.300"
                mt="2px"
                mr={3}
                _hover={{
                  color: "white",
                  bg: "gray.600",
                }}
                _active={{
                  bg: "gray.500",
                }}
                onClick={() => onRefresh(sectionState.dateRangePickerState)}
              >
                <RefreshCcw />
              </IconButton>
            </Tooltip>
          )}
        </Flex>

        <Collapsible.Content>
          <Box
            w="100%"
            overflowX="auto"
            overflowY="hidden"
            maxWidth="100vw"
            paddingBottom="2"
          >
            <Box minWidth="max-content">
              <Stack
                padding="4"
                borderWidth="2px"
                borderRadius="md"
                mt="2"
                borderColor="gray.400"
              >
                {content}
              </Stack>
            </Box>
          </Box>
        </Collapsible.Content>
      </Collapsible.Root>
    </Box>
  );
}
