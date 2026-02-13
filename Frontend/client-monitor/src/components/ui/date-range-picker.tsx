"use client";

import { DateRangePickerState } from "@/app/(main)/dashboard/_interfaces/dateRangePickerState";
import { Box, Input, Button, Flex, Text } from "@chakra-ui/react";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export interface DateRangePickerProps {
  onSubmit: (state: DateRangePickerState) => void;
  dateRangePickerState: DateRangePickerState | null;
}

export default function DateRangePicker({
  dateRangePickerState,
  onSubmit,
}: DateRangePickerProps) {
  const [startDate, setStartDate] = useState<Date | null>(
    dateRangePickerState?.startDate || null,
  );
  const [endDate, setEndDate] = useState<Date | null>(
    dateRangePickerState?.endDate || null,
  );

  const isFormValid = startDate && endDate;

  const onClick = () => {
    if (!isFormValid) return;

    onSubmit({ startDate, endDate });
  };

  return (
    <Flex gap={3} align="flex-end">
      <Box w="200px">
        <Text mb={1} fontSize="sm">
          Дата начала
        </Text>
        <DatePicker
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
