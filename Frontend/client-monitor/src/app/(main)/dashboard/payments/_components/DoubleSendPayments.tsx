"use client";

import { Box, Text } from "@chakra-ui/react";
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
import { getCounterpartyTypeLabel } from "@/enums/CounterpartyType";
import { getPaymentWayTypeLabel, PaymentWayType } from "@/enums/PaymentWayType";
import { DataGridHeader } from "../../_components/data-grid-header";
import { GridColumn } from "../../_interfaces/gridColumn";
import { GroupColumn } from "../../_interfaces/groupColumn";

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

  const outerGrid = "180px 1fr";
  const innerGrid = "220px 180px 140px 140px";
  const columnGap = "24px";

  const paymentRowHeight = 32;
  const visiblePayments = 2;

  const paymentsBlockMaxHeight = paymentRowHeight * visiblePayments + 16; // padding

  const contractBlockHeight = 200;
  const visibleContracts = 3;

  const contractsContainerMaxHeight = contractBlockHeight * visibleContracts;

  const loneHeaders: GridColumn[] = [
    {
      key: "contract",
      title: "№ договора",
      width: "180px",
    },
  ];

  const groupHeaders: GroupColumn[] = [
    {
      key: "paymentId",
      title: "ID платежа",
      width: "240px",
      render: (p) => p.paymentId,
    },
    {
      key: "date",
      title: "Дата",
      width: "150px",
      render: (p) => (p.processedOn ? p.processedOn.toLocaleDateString() : "—"),
    },
    {
      key: "way",
      title: "Канал",
      width: "170px",
      render: (p) => getPaymentWayTypeLabel(p.paymentWayType),
    },
    {
      key: "counterparty",
      title: "Инициатор",
      width: "120px",
      render: (p) => getCounterpartyTypeLabel(p.counterpartyType),
    },
  ];

  return (
    <CollapsibleDataSection
      title="Дубли платежей выдачи"
      state={state}
      tooltipText="Успешные платежи выдачи средств, проведенные дважды по одному номеру договора"
      emptyText="Нет задвоенных платежей выдачи"
      errorText="Не удалось загрузить данные"
    >
      <DataGridHeader
        loneHeaders={loneHeaders}
        groupHeaders={groupHeaders}
        columnGap={columnGap}
      />
      <Box maxH={`${contractsContainerMaxHeight}px`} overflowY="auto">
        {doubleSendPayments?.map((item) => (
          <Box
            key={item.contractNumber}
            display="grid"
            gridTemplateColumns={outerGrid}
            columnGap={columnGap}
            alignItems="stretch"
            mb={3}
          >
            {/* Contract number */}
            <Box display="flex" alignItems="center" justifyContent="center">
              <Text fontSize={14} textAlign="center">
                {item.contractNumber}
              </Text>
            </Box>

            {/* Payments block */}
            <Box
              border="1px solid"
              borderColor="gray.500"
              borderRadius="md"
              maxH={`${paymentsBlockMaxHeight}px`}
              overflowY={
                item.payments.length > visiblePayments ? "auto" : "hidden"
              }
              p={2}
            >
              {item.payments.map((p) => (
                <Box
                  key={p.paymentId}
                  display="grid"
                  gridTemplateColumns={innerGrid}
                  columnGap={columnGap}
                  fontSize={14}
                  textAlign="center"
                  alignItems="center"
                  height={`${paymentRowHeight}px`}
                  borderBottom="1px solid"
                  borderColor="gray.600"
                  _last={{ borderBottom: "none" }}
                >
                  <Text>{p.paymentId}</Text>
                  <Text>
                    {p.processedOn ? p.processedOn.toLocaleDateString() : "—"}
                  </Text>
                  <Text>{getPaymentWayTypeLabel(p.paymentWayType)}</Text>
                  <Text>{getCounterpartyTypeLabel(p.counterpartyType)}</Text>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </CollapsibleDataSection>
  );
}
