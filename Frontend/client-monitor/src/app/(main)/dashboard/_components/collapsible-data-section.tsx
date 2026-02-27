"use client";

import {
  Box,
  Collapsible,
  createListCollection,
  Flex,
  Icon,
  IconButton,
  Select,
  Spacer,
  Spinner,
  Stack,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { LuChevronRight } from "react-icons/lu";
import { ReactNode, useState } from "react";
import { CollapsibleSectionState } from "../_interfaces/collapsibleSectionState";
import {
  CalendarSearch,
  ChartLine,
  Info,
  RefreshCcw,
  Table2,
} from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { CustomPopover } from "@/components/ui/popover";
import DateRangePicker from "@/components/ui/date-range-picker";
import { DateRangePickerState } from "../_interfaces/dateRangePickerState";
import { CaseTimeChart, CaseTimeChartPoint } from "./case-time-chart";
import { SectionViewMode } from "@/enums/SectionViewMode";
import { TimeStep } from "@/enums/TimeStep";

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
  chartData?: CaseTimeChartPoint[];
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
  chartData,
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

  const timeStepCollection = createListCollection({
    items: [
      { label: "Час", value: "hour" },
      { label: "День", value: "day" },
      { label: "Неделя", value: "week" },
      { label: "Месяц", value: "month" },
    ],
  });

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

          <Flex alignItems="center" gap={2}>
            {/* Таблицы/График */}
            {sectionState.isOpen && chartData && (
              <Tabs.Root
                value={sectionState.viewMode}
                onValueChange={(e) =>
                  setSectionState({
                    ...sectionState,
                    viewMode: e.value as SectionViewMode,
                  })
                }
                size="sm"
                variant="subtle"
              >
                <Tabs.List gap={1}>
                  <Tabs.Trigger
                    value={SectionViewMode.Table}
                    color="white"
                    _selected={{ color: "white", bg: "gray.600" }}
                    _hover={{ bg: "gray.500" }}
                  >
                    <Icon as={Table2} boxSize={4} />
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    value={SectionViewMode.Chart}
                    color="white"
                    _selected={{ color: "white", bg: "gray.600" }}
                    _hover={{ bg: "gray.500" }}
                  >
                    <Icon as={ChartLine} boxSize={4} />
                  </Tabs.Trigger>
                </Tabs.List>
              </Tabs.Root>
            )}

            {/* Селект шага */}
            {sectionState.isOpen &&
              sectionState.viewMode === SectionViewMode.Chart && (
                <Box ml={1} position="relative" w="100px">
                  <Select.Root
                    collection={timeStepCollection}
                    size="sm"
                    value={[sectionState.timeStep || "day"]}
                    onValueChange={(e) =>
                      setSectionState({
                        ...sectionState,
                        timeStep: e.value[0] as TimeStep,
                      })
                    }
                  >
                    <Select.Trigger
                      cursor="pointer"
                      bg="gray.600"
                      color="white"
                      _hover={{ bg: "gray.500", color: "white" }}
                      _active={{ bg: "gray.400" }}
                    >
                      <Select.ValueText />
                    </Select.Trigger>

                    <Select.Content
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        zIndex: 1000,
                        maxHeight: 200,
                        overflowY: "auto",
                      }}
                      minW="100%"
                      bg="white"
                    >
                      {timeStepCollection.items.map((item) => (
                        <Select.Item
                          item={item}
                          key={item.value}
                          color="black"
                          _highlighted={{
                            bg: "gray.200", // <-- цвет при наведении
                            color: "black",
                          }}
                          _selected={{
                            bg: "gray.300", // <-- цвет выбранного элемента
                            color: "black",
                          }}
                        >
                          {item.label}
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Root>
                </Box>
              )}

            {/* Кнопка выбора даты */}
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

                <CustomPopover.Content w="400px" bg="white">
                  <DateRangePicker
                    dateRangePickerState={sectionState.dateRangePickerState}
                    onSubmit={onDatePickerSubmit}
                    onValidityChange={setIsDateRangeValid}
                  />
                </CustomPopover.Content>
              </CustomPopover.Root>
            )}

            {/* Кнопка обновить */}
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
                {(!sectionState.viewMode ||
                  sectionState.viewMode === SectionViewMode.Table) &&
                  content}

                {sectionState.viewMode === SectionViewMode.Chart &&
                  (dataLoadState !== DataLoadState.Success
                    ? content
                    : chartData && <CaseTimeChart data={chartData} />)}
              </Stack>
            </Box>
          </Box>
        </Collapsible.Content>
      </Collapsible.Root>
    </Box>
  );
}
