"use client";

import { Box } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { DoubleSendPaymentsApiResponse } from "../_interfaces/DoubleSendPaymentsApiResponse";
import { httpClient } from "@/httpClients/httpClient";
import {
  ApiPaymentsEndpoint,
  GetDoubleSendPaymentEndpoint,
} from "@/constants/endpoint-constants";
import {
  CollapsibleDataSection,
  LoadState,
} from "../../_components/collapsible-data-section";

export default function DoubleSendPayments() {
  const [doubleSendPayments, setDoubleSendPayments] = useState<
    DoubleSendPaymentsApiResponse[] | null
  >(null); // null = данные ещё не пришли
  const [error, setError] = useState(false); // состояние ошибки
  const fetchedRef = useRef(false);

  useEffect(() => {
    const fetchDoubleSendPayments = async () => {
      if (fetchedRef.current) return;
      fetchedRef.current = true;

      const endDate = new Date("2025-12-31");
      const fromDate = new Date(endDate);
      fromDate.setDate(endDate.getDate() - 30);

      try {
        const response = await httpClient.get<DoubleSendPaymentsApiResponse[]>(
          ApiPaymentsEndpoint + GetDoubleSendPaymentEndpoint,
          {
            params: {
              StartDate: fromDate.toISOString(),
              EndDate: endDate.toISOString(),
            },
          },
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

  let state: LoadState;

  if (error) state = LoadState.Error;
  else if (doubleSendPayments === null) state = LoadState.Loading;
  else if (doubleSendPayments.length === 0) state = LoadState.Empty;
  else state = LoadState.Success;

  return (
    <CollapsibleDataSection
      title="Дубли платежей выдачи"
      state={state}
      tooltipText="Успешные платежи выдачи средств, проведенные дважды по одному номеру договора"
      emptyText="Нет задвоенных платежей выдачи"
      errorText="Не удалось загрузить данные"
    >
      {doubleSendPayments?.map((x) => (
        <Box key={x.contractNumber}>{x.contractNumber}</Box>
      ))}
    </CollapsibleDataSection>
  );
}
