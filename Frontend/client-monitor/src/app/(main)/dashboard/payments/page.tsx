"use client";

import { Box, Collapsible, Spinner, Stack } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { DoubleSendPaymentsApiResponse } from "./_interfaces/DoubleSendPaymentsApiResponse";
import { httpClient } from "@/httpClients/httpClient";
import {
  ApiPaymentsEndpoint,
  GetDoubleSendPaymentEndpoint,
} from "@/constants/endpoint-constants";
import { LuChevronRight } from "react-icons/lu";

export default function PaymentsPage() {
  const [doubleSendPayments, setDoubleSendPayments] = useState<
    DoubleSendPaymentsApiResponse[] | null
  >(null); // null = данные ещё не пришли
  const [error, setError] = useState(false); // состояние ошибки
  const fetchedRef = useRef(false);

  useEffect(() => {
    const fetchDoubleSendPayments = async () => {
      if (fetchedRef.current) return;
      fetchedRef.current = true;

      try {
        const response = await httpClient.get<DoubleSendPaymentsApiResponse[]>(
          ApiPaymentsEndpoint + GetDoubleSendPaymentEndpoint,
          { params: { AllTimeQuery: true } },
        );
        setDoubleSendPayments(response.data);
        setError(false);
      } catch (err) {
        console.error("Ошибка получения данных о задвоенных платежах:", err);
        setDoubleSendPayments(null);
        setError(true);
      }
    };

    fetchDoubleSendPayments();
  }, []);

  let content;

  if (error) {
    content = "Не удалось загрузить данные";
  } else if (doubleSendPayments === null) {
    content = (
      <Box display="flex" alignItems="center" gap={2}>
        <Spinner size="sm" />
        <Box>Обновление...</Box>
      </Box>
    );
  } else if (doubleSendPayments.length === 0) {
    content = "Нет задвоенных платежей выдачи.";
  } else {
    content = doubleSendPayments.map((x) => (
      <Box key={x.contractNumber}>{x.contractNumber}</Box>
    ));
  }

  return (
    <Box
      w="100%"
      p={2}
      bgColor="gray.600"
      borderRadius="md"
      alignContent="center"
    >
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger display="flex" gap="2" alignItems="center">
          <Collapsible.Indicator
            transition="transform 0.2s"
            _open={{ transform: "rotate(90deg)" }}
          >
            <LuChevronRight />
          </Collapsible.Indicator>
          Задвоенные платежи выдачи
        </Collapsible.Trigger>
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
