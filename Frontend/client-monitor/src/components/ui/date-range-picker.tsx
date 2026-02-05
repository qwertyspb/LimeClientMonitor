"use client";

import { Box, Input, Button, Flex, Text } from "@chakra-ui/react";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function DateRangePicker() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  return (
    <Flex gap={3} align="center">
      <Box>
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
          customInput={<Input />}
          dateFormat="dd.MM.yyyy"
        />
      </Box>

      <Box>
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
          customInput={<Input />}
          dateFormat="dd.MM.yyyy"
        />
      </Box>

      <Button
        onClick={() => console.log({ startDate, endDate })}
        colorScheme="blue"
      >
        Применить
      </Button>
    </Flex>
  );
}
