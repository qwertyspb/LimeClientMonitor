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
  DataLoadState,
} from "../../_components/collapsible-data-section";
import { getCounterpartyTypeLabel } from "@/enums/CounterpartyType";
import { getPaymentWayTypeLabel } from "@/enums/PaymentWayType";
import { DataGridHeader } from "../../_components/data-grid-header";
import { GridColumn } from "../../_interfaces/gridColumn";
import { GroupColumn } from "../../_interfaces/groupColumn";
import { DataGridRow } from "../../_components/data-grid-row";
import { DataGridBox } from "../../_components/data-grid-box";
import { useSessionStorage } from "@/hooks/useSessionStorage";
import { COLLAPSIBLE_SECTION_STORAGE_KEY } from "@/constants/design/storage-constants";
import { CollapsibleSectionState } from "../../_interfaces/collapsibleSectionState";

// #region Константы отображения
const OUTER_GRID = "180px 1fr";
const COLUMN_GAP = "24px";
const PAYMENT_ROW_HEIGHT = 32;

const LONE_HEADERS: GridColumn[] = [
  { key: "contract", title: "№ договора", width: "180px" },
];

const GROUP_HEADERS: GridColumn[] = [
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

const GROUP_COLUMNS: GroupColumn[] = [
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

// #endregion

export default function DoubleSendPayments() {
  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_DoubleSendPayments}`,
      {
        isOpen: false,
      },
    );

  const [doubleSendPayments, setDoubleSendPayments] = useState<
    DoubleSendPaymentsDataDto[] | null
  >(null); // null = данные ещё не пришли

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false); // состояние ошибки

  //#region Загрузка данных
  const fetchData = async (isForced: boolean) => {
    if (isLoading) return;

    setIsLoading(true);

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
            IsForced: isForced,
          },
        },
      );

      // await new Promise((res) => setTimeout(res, 2000));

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
    } finally {
      setIsLoading(false);
    }
  };

  const fetchSoftData = async () => {
    if (sectionState.isOpen && doubleSendPayments == null) {
      await fetchData(false);
    }
  };

  const fetchRefreshData = async () => {
    if (sectionState.isOpen) {
      await fetchData(true);
    }
  };

  useEffect(() => {
    fetchSoftData();
  }, [sectionState]);

  // #endregion

  // Определение состояния загрузки
  let dataLoadState: DataLoadState;
  if (error) dataLoadState = DataLoadState.Error;
  else if (isLoading) dataLoadState = DataLoadState.Loading;
  else if (doubleSendPayments?.length === 0) dataLoadState = DataLoadState.Empty;
  else dataLoadState = DataLoadState.Success;

  // #region Рендер
  return (
    <CollapsibleDataSection
      title="Дубли платежей выдачи"
      dataLoadState={dataLoadState}
      tooltipText="Успешные платежи выдачи средств, проведенные дважды по одному номеру договора"
      emptyText="Нет задвоенных платежей выдачи"
      errorText="Не удалось загрузить данные"
      refresh={() => fetchRefreshData()}
      sectionState={sectionState}
      setSectionState={(s) => setSectionState(s)}
    >
      <DataGridHeader
        loneHeaders={LONE_HEADERS}
        groupHeaders={GROUP_HEADERS}
        columnGap={COLUMN_GAP}
      />
      <DataGridBox>
        {doubleSendPayments?.map((item) => (
          <DataGridRow
            key={item.contractNumber}
            loneValue={<Text>{item.contractNumber}</Text>}
            groupItems={item.payments}
            groupColumns={GROUP_COLUMNS}
            outerGrid={OUTER_GRID}
            columnGap={COLUMN_GAP}
            rowHeight={PAYMENT_ROW_HEIGHT}
            visibleRows={2}
          />
        ))}
      </DataGridBox>
    </CollapsibleDataSection>
  );
  // #endregion
}
