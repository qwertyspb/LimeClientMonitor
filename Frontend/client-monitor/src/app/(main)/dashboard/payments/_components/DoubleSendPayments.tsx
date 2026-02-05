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
import { getPaymentWayTypeLabel } from "@/enums/PaymentWayType";
import { DataGridHeader } from "../../_components/data-grid-header";
import { GridColumn } from "../../_interfaces/gridColumn";
import { GroupColumn } from "../../_interfaces/groupColumn";
import { DataGridRow } from "../../_components/data-grid-row";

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
  const columnGap = "24px";
  const paymentRowHeight = 32;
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

  const groupHeaders: GridColumn[] = [
    {
      key: "paymentId",
      title: "ID платежа",
      width: "240px",
    },
    {
      key: "date",
      title: "Дата",
      width: "150px",
    },
    {
      key: "way",
      title: "Канал",
      width: "170px",
    },
    {
      key: "counterparty",
      title: "Инициатор",
      width: "120px",
    },
  ];

  const groupColumns: GroupColumn[] = [
    {
      key: "paymentId",
      title: "ID платежа",
      width: "230px",
      render: (p) => p.paymentId,
    },
    {
      key: "date",
      title: "Дата",
      width: "160px",
      render: (p) => (p.processedOn ? p.processedOn.toLocaleDateString() : "—"),
    },
    {
      key: "way",
      title: "Канал",
      width: "160px",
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
          <DataGridRow
            key={item.contractNumber}
            loneValue={<Text>{item.contractNumber}</Text>}
            groupItems={item.payments}
            groupColumns={groupColumns}
            outerGrid={outerGrid}
            columnGap={columnGap}
            rowHeight={paymentRowHeight}
            visibleRows={2}
          />
        ))}
      </Box>
    </CollapsibleDataSection>
  );
}
