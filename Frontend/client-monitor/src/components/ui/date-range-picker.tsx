"use client";

import { DateRangePickerState } from "@/app/(main)/dashboard/_interfaces/dateRangePickerState";
import { parseDateOnly, toDateOnlyString } from "@/helpers/dateStringConverter";
import { Box, Input, Button, Flex, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export interface DateRangePickerProps {
  onSubmit: (state: DateRangePickerState) => void;
  dateRangePickerState: DateRangePickerState | null;
  onValidityChange?: (isValid: boolean) => void;
}

export default function DateRangePicker({
  dateRangePickerState,
  onSubmit,
  onValidityChange,
}: DateRangePickerProps) {
  const [startDateString, setStartDateString] = useState<string | null>(
    dateRangePickerState?.startDate || null,
  );
  const [endDateString, setEndDateString] = useState<string | null>(
    dateRangePickerState?.endDate || null,
  );

  const isFormValid = startDateString && endDateString;

  useEffect(() => {
    onValidityChange?.(!!isFormValid);
  }, [isFormValid, onValidityChange]);

  const onClick = () => {
    if (!isFormValid) return;

    onSubmit({ startDate: startDateString, endDate: endDateString });
  };

  const setStartDate = (date: Date | null) => {
    const stringDate = toDateOnlyString(date);
    setStartDateString(stringDate);
  };

  const setEndDate = (date: Date | null) => {
    const stringDate = toDateOnlyString(date);
    setEndDateString(stringDate);
  };

  const startDate = parseDateOnly(startDateString);
  const endDate = parseDateOnly(endDateString);

  return (
    <Flex gap={3} align="flex-end">
      <Box w="200px">
        <Text mb={1} fontSize="sm">
          Дата начала
        </Text>
        <DatePicker
          preventOpenOnFocus
          selected={startDate}
          onChange={(date: Date | null) => {
            setStartDate(date);
            // Если дата начала позже конца — сбрасываем конец
            if (endDate && date && date > endDate) setEndDate(null);
          }}
          selectsStart
          startDate={startDate}
          endDate={endDate}
          customInput={<Input size="sm" />}
          dateFormat="dd.MM.yyyy"
        />
      </Box>

      <Box w="200px">
        <Text mb={1} fontSize="sm">
          Дата окончания
        </Text>
        <DatePicker
          selected={endDate}
          onChange={(date: Date | null) => setEndDate(date)}
          selectsEnd
          startDate={startDate}
          endDate={endDate}
          minDate={startDate || undefined} // не можем выбрать раньше начала
          customInput={<Input size="sm" />}
          dateFormat="dd.MM.yyyy"
        />
      </Box>

      <Button size="sm" onClick={onClick} disabled={!isFormValid}>
        Применить
      </Button>
    </Flex>
  );
}
