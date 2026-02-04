"use client";

import { Box, Stack, Text } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import {
  DoubleSendPaymentsApiResponse,
  DoubleSendPaymentsConverter,
  DoubleSendPaymentsDataDto,
} from "../_interfaces/DoubleSendPaymentsApiResponse";
import { httpClient } from "@/httpClients/httpClient";
import {
  ApiPaymentsEndpoint,
  GetDoubleSendPaymentEndpoint,
} from "@/constants/endpoint-constants";
import {
  CollapsibleDataSection,
  LoadState,
} from "../../_components/collapsible-data-section";
import {
  CounterpartyType,
  getCounterpartyTypeLabel,
} from "@/enums/CounterpartyType";
import { getPaymentWayTypeLabel, PaymentWayType } from "@/enums/PaymentWayType";

export default function DoubleSendPayments() {
  const [doubleSendPayments, setDoubleSendPayments] = useState<
    DoubleSendPaymentsDataDto[] | null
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
        setDoubleSendPayments(
          response.data.map((item) =>
            new DoubleSendPaymentsConverter(item).map(),
          ),
        );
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

  const gridColumns = "180px 220px 180px 140px 140px";
  const columnGap = "24px";

  return (
    <CollapsibleDataSection
      title="Дубли платежей выдачи"
      state={state}
      tooltipText="Успешные платежи выдачи средств, проведенные дважды по одному номеру договора"
      emptyText="Нет задвоенных платежей выдачи"
      errorText="Не удалось загрузить данные"
    >
      <Box
        display="grid"
        gridTemplateColumns={gridColumns}
        columnGap={columnGap}
        fontSize={14}
        fontWeight="semibold"
        textAlign="center"
        mb={2}
      >
        <Text>№ договора</Text>
        <Text>ИД платежа</Text>
        <Text>Дата проведения</Text>
        <Text>Канал</Text>
        <Text>Инициатор</Text>
      </Box>
      {doubleSendPayments?.map((item) =>
        item.payments.map((p) => (
          <Box
            key={p.paymentId}
            display="grid"
            gridTemplateColumns={gridColumns}
            columnGap={columnGap}
            fontSize={14}
            textAlign="center"
            alignItems="center"
            py={1}
          >
            <Text>{item.contractNumber}</Text>
            <Text>{p.paymentId}</Text>
            <Text>
              {p.processedOn
                ? new Date(p.processedOn).toLocaleDateString()
                : "Не указано"}
            </Text>
            <Text>{getPaymentWayTypeLabel(p.paymentWayType)}</Text>
            <Text>{getCounterpartyTypeLabel(p.counterpartyType)}</Text>
          </Box>
        )),
      )}
    </CollapsibleDataSection>
  );
}
